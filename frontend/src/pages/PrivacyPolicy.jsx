import React from 'react';
import { FileText } from 'lucide-react';
import LegalPageLayout from '../components/common/LegalPageLayout';

const PRIVACY_SECTIONS = [
  {
    id: 'information-collected',
    title: 'Information We Collect',
    summary:
      'We collect only the information needed to operate HireTrail, verify user identity, connect qualified candidates with vetted employers, and protect platform integrity.',
    points: [
      {
        label: 'Account & Verification Details',
        text: 'Username, email address, hashed password, optional phone number, account role (job seeker or employer), and one-time email verification records.',
      },
      {
        label: 'Candidate Profiles & Resumes',
        text: 'Skills, work experience, education, portfolio links, cover letter drafts, and uploaded PDF/DOC/DOCX resume documents.',
      },
      {
        label: 'Applications, Alerts & Interviews',
        text: 'Submitted job applications, status history events, interview schedules, saved searches, and daily or instant job alert preferences.',
      },
      {
        label: 'Employer & Company Records',
        text: 'Company profiles, official domain details, verification submissions, job requisitions, and user-submitted company reviews.',
      },
      {
        label: 'Security & Diagnostic Logs',
        text: 'IP rate-limit counters, login attempt protections, and server error traces used strictly to defend accounts against abuse.',
      },
    ],
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    paragraphs: [
      'Your data powers core career marketplace workflows: authenticating sessions, delivering relevant job recommendations, tracking application timelines, notifying candidates of recruiter updates, and surfacing verified employer badges.',
    ],
    points: [
      {
        label: 'Talent Matching',
        text: 'Computing transparent skill-overlap, location, and compensation fit scores to highlight pertinent roles and applicants.',
      },
      {
        label: 'Transactional Communications',
        text: 'Sending OTP sign-up verification codes, password reset links, saved-search job alerts, and application or interview notifications.',
      },
      {
        label: 'Trust & Safety',
        text: 'Detecting duplicate or spam job postings, reviewing community content reports, and enforcing moderation decisions.',
      },
    ],
  },
  {
    id: 'ai-and-resumes',
    title: 'Resume Parsing & AI Features',
    paragraphs: [
      'When you trigger optional AI tools — such as resume auto-fill parsing, job description drafting, or applicant match scoring — only the fields required for that request are processed.',
      'Parsed resume data populates editable form fields in your profile so you always review and confirm changes before anything is saved.',
    ],
    callout:
      'HireTrail never sells candidate resumes or personal contact details to third-party data brokers or external advertising networks.',
  },
  {
    id: 'data-sharing',
    title: 'When Data Is Shared',
    points: [
      {
        label: 'Direct Applications',
        text: 'When you apply to a role (including one-click apply with a saved resume), your profile details, resume, and cover note become visible to that employer’s authorized hiring account.',
      },
      {
        label: 'Public Marketplace Content',
        text: 'Published job requisitions, verified company pages, and approved company reviews are visible to marketplace visitors.',
      },
      {
        label: 'Infrastructure Providers',
        text: 'Reputable cloud hosting, transactional email delivery, and configured AI API providers process requests strictly under operational confidentiality.',
      },
    ],
  },
  {
    id: 'cookies-and-tokens',
    title: 'Cookies & Session Storage',
    paragraphs: [
      'HireTrail prioritizes XSS-resilient session design instead of tracking cookies:',
    ],
    points: [
      {
        label: 'Refresh Cookie',
        text: 'Session continuity relies on an httpOnly, SameSite refresh cookie inaccessible to client-side JavaScript.',
      },
      {
        label: 'In-Memory Access Token',
        text: 'Short-lived access tokens stay in browser memory rather than persistent localStorage.',
      },
      {
        label: 'Interface Preferences',
        text: 'Your light/dark theme selection is stored locally so the interface opens in your preferred mode without tracking you across sites.',
      },
    ],
  },
  {
    id: 'retention-and-rights',
    title: 'Data Retention & Your Controls',
    points: [
      {
        label: 'Access & Edit',
        text: 'Inspect, preview, download, update, or replace your profile fields, skills, and uploaded resumes anytime from your Profile workspace.',
      },
      {
        label: 'Alert & Notification Opt-Out',
        text: 'Pause or delete saved job alerts in a single click from Saved Jobs.',
      },
      {
        label: 'Account & Record Removal',
        text: 'You may request export or permanent deletion of your account data by contacting privacy@hiretrail.com.',
      },
    ],
  },
];

export const PrivacyPolicy = () => {
  return (
    <LegalPageLayout
      badge="Privacy Policy"
      title="How HireTrail Respects & Protects Your Data"
      subtitle="Transparent practices explaining what career information we collect, why we process it, and the controls you hold over your profile, resumes, and sessions."
      lastUpdated="December 9, 2026"
      icon={FileText}
      sections={PRIVACY_SECTIONS}
      footerNote="Questions about data handling or deletion requests? Reach our privacy team at privacy@hiretrail.com."
    />
  );
};

export default PrivacyPolicy;
