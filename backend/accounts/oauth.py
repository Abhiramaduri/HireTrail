"""
Google OAuth 2.0 verification & stateless onboarding token helpers.

Supports three standard credential inputs so React clients can authenticate using
Google Identity Services ID tokens (`credential`), OAuth2 popup `access_token`, or
Authorization Code (`code` + `redirect_uri`).
"""
import json
import re
import secrets
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from django.conf import settings as django_settings
from django.core.signing import BadSignature, SignatureExpired, TimestampSigner

GOOGLE_TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo"
GOOGLE_USERINFO_URL = "https://openidconnect.googleapis.com/v1/userinfo"
GOOGLE_TOKEN_EXCHANGE_URL = "https://oauth2.googleapis.com/token"
GOOGLE_VALID_ISSUERS = ("accounts.google.com", "https://accounts.google.com")
ONBOARDING_SIGNER_SALT = "hiretrail-google-oauth-onboarding"
ONBOARDING_MAX_AGE_SECONDS = 600


class GoogleOAuthError(Exception):
    """Raised when Google token verification or exchange fails."""

    def __init__(self, detail, status_code=400):
        super().__init__(detail)
        self.detail = detail
        self.status_code = status_code


def get_google_client_id():
    return (getattr(django_settings, "GOOGLE_CLIENT_ID", "") or "").strip()


def get_google_client_secret():
    return (getattr(django_settings, "GOOGLE_CLIENT_SECRET", "") or "").strip()


def get_allowed_google_client_ids():
    allowed = list(getattr(django_settings, "GOOGLE_OAUTH_ALLOWED_CLIENT_IDS", []) or [])
    primary = get_google_client_id()
    if primary and primary not in allowed:
        allowed.insert(0, primary)
    return [cid.strip() for cid in allowed if cid and cid.strip()]


def _parse_bool(val):
    if isinstance(val, bool):
        return val
    if isinstance(val, str):
        return val.strip().lower() == "true"
    return False


def _http_json_request(url, data=None, headers=None, timeout=10):
    req_headers = {"Accept": "application/json", **(headers or {})}
    req = Request(url, data=data, headers=req_headers)
    try:
        with urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except HTTPError as exc:
        body = ""
        try:
            body = exc.read().decode("utf-8", errors="ignore")
            parsed = json.loads(body)
            err_msg = parsed.get("error_description") or parsed.get("error") or body
        except Exception:
            err_msg = body or str(exc)
        raise GoogleOAuthError(f"Google authentication rejected: {err_msg}", status_code=400)
    except URLError as exc:
        raise GoogleOAuthError(f"Unable to reach Google authentication servers: {exc.reason}", status_code=503)


def _validate_google_claims(payload, allowed_client_ids, require_iss=True):
    if require_iss and payload.get("iss") not in GOOGLE_VALID_ISSUERS:
        raise GoogleOAuthError("Invalid Google token issuer.", status_code=400)

    aud = payload.get("aud") or payload.get("azp") or ""
    if allowed_client_ids and aud not in allowed_client_ids:
        raise GoogleOAuthError("Google token client ID does not match this application.", status_code=400)

    email = (payload.get("email") or "").strip().lower()
    sub = str(payload.get("sub") or "").strip()
    if not email or not sub:
        raise GoogleOAuthError("Google account did not return an email and subject ID.", status_code=400)

    if not _parse_bool(payload.get("email_verified")):
        raise GoogleOAuthError("Your Google account email must be verified before signing in.", status_code=400)

    return {
        "sub": sub,
        "email": email,
        "name": (payload.get("name") or "").strip(),
        "picture": (payload.get("picture") or "").strip(),
    }


def verify_google_id_token(id_token):
    """Validates a Google OIDC ID token via Google's tokeninfo endpoint."""
    allowed_ids = get_allowed_google_client_ids()
    if not allowed_ids:
        raise GoogleOAuthError("Google OAuth is not configured on this server.", status_code=503)

    query = urlencode({"id_token": id_token})
    payload = _http_json_request(f"{GOOGLE_TOKENINFO_URL}?{query}")
    return _validate_google_claims(payload, allowed_ids, require_iss=True)


def verify_google_access_token(access_token):
    """Validates an OAuth2 access token against tokeninfo and fetches OIDC userinfo."""
    allowed_ids = get_allowed_google_client_ids()
    if not allowed_ids:
        raise GoogleOAuthError("Google OAuth is not configured on this server.", status_code=503)

    query = urlencode({"access_token": access_token})
    token_info = _http_json_request(f"{GOOGLE_TOKENINFO_URL}?{query}")

    aud = token_info.get("aud") or token_info.get("azp") or ""
    if aud not in allowed_ids:
        raise GoogleOAuthError("Google access token client ID does not match this application.", status_code=400)

    userinfo = _http_json_request(
        GOOGLE_USERINFO_URL,
        headers={"Authorization": f"Bearer {access_token}"},
    )
    # Merge token_info claims if userinfo omits anything
    merged = {
        "sub": userinfo.get("sub") or token_info.get("sub"),
        "email": userinfo.get("email") or token_info.get("email"),
        "email_verified": userinfo.get("email_verified", token_info.get("email_verified")),
        "name": userinfo.get("name") or "",
        "picture": userinfo.get("picture") or "",
        "aud": aud,
    }
    return _validate_google_claims(merged, allowed_ids, require_iss=False)


def exchange_google_auth_code(code, redirect_uri="postmessage"):
    """Exchanges an authorization code for tokens and verifies the resulting Google identity."""
    client_id = get_google_client_id()
    client_secret = get_google_client_secret()
    if not client_id or not client_secret:
        raise GoogleOAuthError(
            "Google OAuth authorization code exchange requires both GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.",
            status_code=503,
        )

    body = urlencode(
        {
            "code": code,
            "client_id": client_id,
            "client_secret": client_secret,
            "redirect_uri": redirect_uri or "postmessage",
            "grant_type": "authorization_code",
        }
    ).encode("utf-8")

    token_payload = _http_json_request(
        GOOGLE_TOKEN_EXCHANGE_URL,
        data=body,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    if token_payload.get("id_token"):
        return verify_google_id_token(token_payload["id_token"])
    if token_payload.get("access_token"):
        return verify_google_access_token(token_payload["access_token"])
    raise GoogleOAuthError("Google code exchange returned no usable identity token.", status_code=400)


def verify_google_credentials(*, id_token=None, access_token=None, code=None, redirect_uri="postmessage"):
    """Unified dispatcher for Google credential verification."""
    if id_token:
        return verify_google_id_token(id_token)
    if access_token:
        return verify_google_access_token(access_token)
    if code:
        return exchange_google_auth_code(code, redirect_uri=redirect_uri or "postmessage")
    raise GoogleOAuthError("A Google credential, access_token, or authorization code is required.", status_code=400)


def create_google_onboarding_token(identity):
    """Creates a short-lived signed token carrying verified Google identity across role selection."""
    signer = TimestampSigner(salt=ONBOARDING_SIGNER_SALT)
    return signer.sign_object(identity)


def verify_google_onboarding_token(token):
    """Verifies and unpacks the signed onboarding token."""
    signer = TimestampSigner(salt=ONBOARDING_SIGNER_SALT)
    try:
        identity = signer.unsign_object(token, max_age=ONBOARDING_MAX_AGE_SECONDS)
    except SignatureExpired:
        raise GoogleOAuthError("Google sign-up session expired. Please continue with Google again.", status_code=400)
    except (BadSignature, ValueError):
        raise GoogleOAuthError("Invalid Google onboarding token.", status_code=400)

    if not isinstance(identity, dict) or not identity.get("sub") or not identity.get("email"):
        raise GoogleOAuthError("Malformed Google onboarding payload.", status_code=400)
    return identity


def build_unique_username(email, full_name="", user_model=None):
    """Generates a valid, collision-free Django username derived from Google profile info."""
    if user_model is None:
        from django.contrib.auth import get_user_model
        user_model = get_user_model()

    seed = (email.split("@")[0] if email else full_name) or "user"
    base = re.sub(r"[^a-zA-Z0-9._-]", "_", seed).strip("._-") or "user"
    base = base[:130]

    candidate = base
    while user_model.objects.filter(username__iexact=candidate).exists():
        candidate = f"{base}_{secrets.token_hex(3)}"[:150]
    return candidate
