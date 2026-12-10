import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-sand-canvas border-t border-sand-border pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-10 pb-12 border-b border-sand-border">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl wine-gradient-bg flex items-center justify-center text-white shadow-wine-sm">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-wine-deep">
                Hire<span className="text-brand-azure">Trail</span>
              </span>
            </Link>
            <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
              The premier career marketplace connecting visionary organizations with top-tier technology, design, and executive talent.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-wine-burgundy">
              <ShieldCheck className="w-4 h-4 text-wine-deep" />
              <span>Verified Employers & Curated Compensation</span>
            </div>
          </div>

          {/* Candidates */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-wine-deep">
              For Job Seekers
            </h4>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link to="/jobs" className="hover:text-wine-deep transition-colors">
                  Browse All Jobs
                </Link>
              </li>
              <li>
                <Link to="/jobs?job_type=remote" className="hover:text-wine-deep transition-colors">
                  Remote Positions
                </Link>
              </li>
              <li>
                <Link to="/companies" className="hover:text-wine-deep transition-colors">
                  Top Companies
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-wine-deep transition-colors">
                  Create Seeker Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Employers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-wine-deep">
              For Employers
            </h4>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link to="/register?role=employer" className="hover:text-wine-deep transition-colors">
                  Post an Opportunity
                </Link>
              </li>
              <li>
                <Link to="/employer/dashboard" className="hover:text-wine-deep transition-colors">
                  Hiring Dashboard
                </Link>
              </li>
              <li>
                <Link to="/employer/jobs" className="hover:text-wine-deep transition-colors">
                  Candidate Pipeline
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-wine-deep transition-colors">
                  Recruiter Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex items-center justify-center sm:justify-end text-xs text-ink-subtle gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-wine-deep transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-wine-deep transition-colors">
              Terms of Service
            </Link>
            <Link to="/security-standards" className="hover:text-wine-deep transition-colors">
              Security Standards
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
