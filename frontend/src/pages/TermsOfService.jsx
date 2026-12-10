import React from 'react';
import { Scale } from 'lucide-react';
import LegalPageLayout from '../components/common/LegalPageLayout';

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    summary:
      'By accessing or creating an account on HireTrail as a visitor, job seeker, or employer representative, you agree to follow these Terms of Service and all applicable marketplace rules.',
    paragraphs: [
      'You must be at least 18 years old (or the legal age of employment in your jurisdiction) and legally authorized to enter into binding agreements to maintain an active HireTrail account.',
    ],
  },
  {
    id: 'accounts-and-roles',
    title: 'Accounts, Verification & Security',
    points: [
      {
        label: 'Accurate Registration',
        text: 'Users must verify their email via one-time passcode and provide truthful identity details. Impersonating another person, company, or recruiter is strictly prohibited.',
      },
      {
        label: 'Single-Role Separation',
        text: 'Job seeker permissions and employer permissions are strictly separated. Employer tools are reserved for legitimate hiring teams recruiting for real openings.',
      },
      {
        label: 'Credential Stewardship',
        text: 'You are responsible for safeguarding your login credentials and signing out of shared devices so unauthorized actors cannot misuse your session.',
      },
    ],
  },
  {
    id: 'job-seeker-commitments',
    title: 'Job Seeker Responsibilities',
    points: [
      {
        label: 'Authentic Credentials',
        text: 'Resumes, employment histories, skills, and portfolio links uploaded to HireTrail must accurately represent your own qualifications.',
      },
      {
        label: 'Respectful Reviews',
        text: 'Company reviews must reflect genuine first-hand interviewing or employment experiences without defamatory claims, hate speech, or confidential trade secrets.',
      },
      {
        label: 'Appropriate Applications',
        text: 'Avoid automated mass-applying or submitting deceptive attachments designed to bypass file-type or security validation.',
      },
    ],
  },
  {
    id: 'employer-commitments',
    title: 'Employer & Recruiter Standards',
    points: [
      {
        label: 'Genuine Requisitions',
        text: 'Every published role must represent an active, legitimate position with honest job scope, location/remote eligibility, and compensation ranges.',
      },
      {
        label: 'Verified Representation',
        text: 'Submitting false corporate websites, registration details, or domain proofs during Company Verification results in immediate revocation and account suspension.',
      },
      {
        label: 'Candidate Privacy Duty',
        text: 'Employers may use applicant profiles, emails, and resumes exclusively to evaluate candidates for the applied role — never for unrelated marketing or resale.',
      },
    ],
  },
  {
    id: 'prohibited-conduct',
    title: 'Prohibited Conduct & Anti-Spam Rules',
    paragraphs: [
      'To preserve a high-signal marketplace, users may not:',
    ],
    points: [
      {
        label: 'Duplicate or Phishing Listings',
        text: 'Publish repetitive spam listings, advance-fee schemes, unpaid deceptive trials, or external credential-harvesting links.',
      },
      {
        label: 'Automated Abuse',
        text: 'Scrape listings at scale, probe internal endpoints, circumvent rate limiting or account lockouts, or upload executable payloads disguised as resumes.',
      },
      {
        label: 'Harassment & Discrimination',
        text: 'Post unlawful discriminatory requirements or abusive messages during interviews, reviews, or status updates.',
      },
    ],
  },
  {
    id: 'moderation-and-enforcement',
    title: 'Moderation, Reporting & Termination',
    paragraphs: [
      'HireTrail operates user reporting workflows (`Report Job` / `Report Company`), automated duplicate/spam screening, and administrative audit queues.',
      'We reserve the right to hide flagged listings, unverify companies, revoke offending content, or suspend/ban accounts that violate these terms without prior notice.',
    ],
    callout:
      'Flagged listings or suspicious recruiter activity can be reported directly from any job or company page for prompt moderator review.',
  },
  {
    id: 'liability-and-changes',
    title: 'Disclaimers & Updates to Terms',
    paragraphs: [
      'HireTrail acts as a curated marketplace venue connecting candidates and employers; we do not guarantee employment offers, candidate availability, or hiring outcomes.',
      'We may update these Terms from time to time to reflect new platform capabilities or legal obligations, updating the "Last updated" date at the top of this page.',
    ],
  },
];

export const TermsOfService = () => {
  return (
    <LegalPageLayout
      badge="Terms of Service"
      title="Marketplace Rules for Candidates & Employers"
      subtitle="Clear standards governing account integrity, truthful job requisitions, fair candidate treatment, and responsible marketplace use."
      lastUpdated="December 9, 2026"
      icon={Scale}
      sections={TERMS_SECTIONS}
      footerNote="For legal notices or policy inquiries regarding these Terms of Service, contact legal@hiretrail.com."
    />
  );
};

export default TermsOfService;
