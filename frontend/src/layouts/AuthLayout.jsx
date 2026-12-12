import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CustomToaster from '../components/common/Toast';
import BrandLogo from '../components/common/BrandLogo';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-sand-canvas flex flex-col py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-azure selection:text-white">
      <CustomToaster />
      {/* Top Bar with back link and logo */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-brand-azureDark dark:hover:text-brand-azure transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <BrandLogo size="sm" />
      </div>

      {/* Main Form Content */}
      <div className="max-w-md w-full mx-auto my-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
