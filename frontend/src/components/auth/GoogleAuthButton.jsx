import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Building2, Loader2, User } from 'lucide-react';
import toast from 'react-hot-toast';
import authApi from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';

const GSI_SCRIPT_ID = 'google-identity-services';
const GSI_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

let gsiLoadPromise = null;

function loadGoogleIdentityScript() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Browser environment required.'));
  }
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve(window.google);
  }
  if (gsiLoadPromise) {
    return gsiLoadPromise;
  }

  gsiLoadPromise = new Promise((resolve, reject) => {
    const existing = document.getElementById(GSI_SCRIPT_ID);
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google));
      existing.addEventListener('error', () => {
        gsiLoadPromise = null;
        reject(new Error('Failed to load Google Sign-In script.'));
      });
      return;
    }

    const script = document.createElement('script');
    script.id = GSI_SCRIPT_ID;
    script.src = GSI_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.google);
    script.onerror = () => {
      gsiLoadPromise = null;
      reject(new Error('Unable to load Google Sign-In. Check your network connection.'));
    };
    document.head.appendChild(script);
  });

  return gsiLoadPromise;
}

const GoogleLogoIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.08.72-2.45 1.16-4.22 1.16-3.24 0-5.98-2.19-6.96-5.14H1.03v3.14C3.04 21.14 7.21 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.04 14.01a7.21 7.21 0 0 1 0-4.02V6.85H1.03a12 12 0 0 0 0 10.3l4.01-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.21 0 3.04 2.86 1.03 6.85l4.01 3.14c.98-2.95 3.72-5.24 6.96-5.24Z"
    />
  </svg>
);

export const GoogleAuthButton = ({
  role,
  label = 'Continue with Google',
  onSuccess,
  onError,
}) => {
  const { loginWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [pendingOnboarding, setPendingOnboarding] = useState(null);

  const envClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();

  const { data: oauthConfig } = useQuery({
    queryKey: ['oauth-config'],
    queryFn: authApi.getOAuthConfig,
    enabled: !envClientId,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const clientId = envClientId || (oauthConfig?.google?.client_id || '').trim();

  useEffect(() => {
    if (clientId) {
      loadGoogleIdentityScript().catch(() => {});
    }
  }, [clientId]);

  const handleBackendExchange = async (payload) => {
    setIsLoading(true);
    try {
      const result = await loginWithGoogle(payload);
      if (result?.needs_role) {
        setPendingOnboarding({
          onboardingToken: result.onboarding_token,
          profile: result.profile || {},
        });
        setIsLoading(false);
        return;
      }

      if (result?.user) {
        toast.success(
          result.is_new_user
            ? `Welcome to HireTrail, ${result.user.username}!`
            : `Welcome back, ${result.user.username}!`
        );
        onSuccess?.(result.user);
      }
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        'Google authentication failed. Please try again.';
      onError?.(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleClick = async () => {
    if (!clientId) {
      const msg =
        'Google OAuth is not configured yet. Add VITE_GOOGLE_CLIENT_ID (or backend GOOGLE_CLIENT_ID) to enable Google sign-in.';
      onError?.(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    onError?.('');
    try {
      const google = await loadGoogleIdentityScript();
      if (!google?.accounts?.oauth2) {
        throw new Error('Google OAuth client is unavailable.');
      }

      const tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'openid email profile',
        callback: async (tokenResponse) => {
          if (tokenResponse?.error || !tokenResponse?.access_token) {
            const errDetail =
              tokenResponse?.error_description ||
              'Google sign-in was cancelled or denied.';
            setIsLoading(false);
            onError?.(errDetail);
            toast.error(errDetail);
            return;
          }

          await handleBackendExchange({
            access_token: tokenResponse.access_token,
            ...(role ? { user_type: role } : {}),
          });
        },
        error_callback: () => {
          setIsLoading(false);
          toast.error('Google sign-in popup was closed or blocked.');
        },
      });

      tokenClient.requestAccessToken({ prompt: 'select_account' });
    } catch (err) {
      setIsLoading(false);
      const msg = err?.message || 'Unable to start Google sign-in.';
      onError?.(msg);
      toast.error(msg);
    }
  };

  if (pendingOnboarding) {
    return (
      <div className="p-4 rounded-2xl border border-brand-azure/40 bg-wine-tint space-y-3">
        <div className="space-y-1">
          <p className="text-xs font-bold text-wine-deep">
            Complete Google Sign-Up
          </p>
          <p className="text-xs text-ink-muted">
            Select how you want to use HireTrail as{' '}
            <span className="font-semibold text-wine-deep">
              {pendingOnboarding.profile?.email}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={isLoading}
            onClick={() =>
              handleBackendExchange({
                onboarding_token: pendingOnboarding.onboardingToken,
                user_type: 'jobseeker',
              })
            }
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-brand-azure text-white text-xs font-semibold hover:bg-brand-azureHover transition-all disabled:opacity-50"
          >
            <User className="w-3.5 h-3.5" />
            Job Seeker
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={() =>
              handleBackendExchange({
                onboarding_token: pendingOnboarding.onboardingToken,
                user_type: 'employer',
              })
            }
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white border border-sand-border text-ink-charcoal text-xs font-semibold hover:border-brand-azure hover:text-brand-azureDark transition-all disabled:opacity-50"
          >
            <Building2 className="w-3.5 h-3.5" />
            Employer
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPendingOnboarding(null)}
          className="text-[11px] text-ink-subtle hover:text-wine-deep hover:underline"
        >
          Cancel and use a different method
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      disabled={isLoading}
      className="w-full inline-flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-sand-border bg-white text-ink-charcoal text-xs sm:text-sm font-medium hover:border-brand-azure hover:bg-sand-surface transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none shadow-wine-sm"
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-brand-azure" />
      ) : (
        <GoogleLogoIcon />
      )}
      <span>{isLoading ? 'Connecting to Google...' : label}</span>
    </button>
  );
};

export default GoogleAuthButton;
