import React from 'react';
import { ShieldCheck } from 'lucide-react';
import LegalPageLayout from '../components/common/LegalPageLayout';

const SECURITY_SECTIONS = [
  {
    id: 'session-and-token-hardening',
    title: 'Session & Token Hardening',
    summary:
      'HireTrail eliminates high-risk persistent token patterns by separating short-lived access credentials from browser-isolated refresh cookies.',
    points: [
      {
        label: 'In-Memory Access Tokens',
        text: 'JWT access tokens live strictly in application memory (`axiosInstance`), preventing malicious scripts from harvesting bearer tokens out of localStorage.',
      },
      {
        label: 'httpOnly Refresh Cookies',
        text: 'Longer-lived refresh credentials are delivered inside httpOnly, SameSite (and Secure in production) cookies inaccessible to DOM JavaScript.',
      },
      {
        label: 'Token Rotation & Blacklisting',
        text: 'Refreshing rotates credentials and blacklists prior tokens on logout so stolen or stale refresh tokens cannot be replayed.',
      },
    ],
  },
  {
    id: 'identity-and-abuse-defense',
    title: 'Identity Protection & Abuse Defense',
    points: [
      {
        label: 'Email OTP Onboarding',
        text: 'New registrations require a time-limited 6-digit email verification code before any seeker or employer account is activated.',
      },
      {
        label: 'Signed Password Reset Links',
        text: 'Password recovery validates cryptographic uid/token pairs server-side against expiration and single-use constraints.',
      },
      {
        label: 'Brute-Force Lockouts & Rate Limiting',
        text: 'Per-IP and per-account throttling defends login, OTP issuance, and password reset routes against credential-stuffing attacks.',
      },
    ],
  },
  {
    id: 'document-and-resume-security',
    title: 'Resume & Document Upload Controls',
    points: [
      {
        label: 'Format & Magic-Byte Inspection',
        text: 'Uploaded resumes are restricted to PDF, DOC, and DOCX files and validated for genuine file headers rather than trusting file extensions alone.',
      },
      {
        label: 'Expiring Signed Downloads',
        text: 'Resume access routes issue time-bound signed URLs tied to authorized applicant or reviewing employer ownership checks.',
      },
      {
        label: 'Frame & Rendering Isolation',
        text: 'Inline resume previews enforce same-origin framing headers (`X-Frame-Options: SAMEORIGIN`) to prevent external clickjacking embeds.',
      },
    ],
  },
  {
    id: 'authorization-architecture',
    title: 'Centralized Role & Object Permissions',
    paragraphs: [
      'Every API resource enforces role-level and object-level permission classes so job seekers cannot access recruiter pipelines and employers can manage only requisitions owned by their verified organization.',
    ],
    points: [
      {
        label: 'Admin Audit Trail',
        text: 'Moderation actions — including content report resolutions, user bans/unbans, and company verification approvals — run exclusively under staff/admin controls.',
      },
      {
        label: 'Safe Error Handling',
        text: 'Structured DRF exception handling prevents internal tracebacks, database details, or secret keys from leaking in API responses.',
      },
    ],
  },
  {
    id: 'marketplace-trust',
    title: 'Company Verification & Listing Screening',
    points: [
      {
        label: 'Verified Employer Badges',
        text: 'Organizations pass verification review (official domain, corporate identity, and admin approval) before receiving the Verified badge.',
      },
      {
        label: 'Duplicate & Spam Detection',
        text: 'New job drafts undergo similarity and spam heuristics before publication to reduce deceptive or cloned postings.',
      },
      {
        label: 'One-Click Community Reporting',
        text: 'Seekers can report suspicious jobs or company profiles directly for moderator investigation and rapid takedown.',
      },
    ],
  },
  {
    id: 'responsible-disclosure',
    title: 'Vulnerability Reporting & Disclosure',
    paragraphs: [
      'If you discover a potential security issue, misconfiguration, or access-control weakness in HireTrail, please disclose it responsibly so our team can verify and remediate it promptly.',
    ],
    callout:
      'Report security vulnerabilities confidentially to security@hiretrail.com with steps to reproduce and impact details — avoid accessing or modifying other users’ data during testing.',
  },
];

export const SecurityStandards = () => {
  return (
    <LegalPageLayout
      badge="Security Standards"
      title="How HireTrail Safeguards Accounts, Resumes & Hiring"
      subtitle="An architectural overview of our authentication lifecycle, file validation, role isolation, and marketplace trust protections."
      lastUpdated="December 9, 2026"
      icon={ShieldCheck}
      sections={SECURITY_SECTIONS}
      footerNote="Found a security concern? Contact security@hiretrail.com. We investigate every good-faith report promptly."
    />
  );
};

export default SecurityStandards;
