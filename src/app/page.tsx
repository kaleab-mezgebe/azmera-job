"use client";

import React from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import MobileBottomNav from "@/components/common/MobileBottomNav";
import Toast from "@/components/common/Toast";
import { t } from "@/lib/i18n";

// Landing & Auth
import LandingView from "@/components/landing/LandingView";
import RoleSelectionView from "@/components/auth/RoleSelectionView";
import SignInView from "@/components/auth/SignInView";
import RegisterView from "@/components/auth/RegisterView";
import ForgotPasswordView from "@/components/auth/ForgotPasswordView";

// Job Seeker Views
import SeekerDashboardView from "@/components/seeker/SeekerDashboardView";
import JobSearchView from "@/components/seeker/JobSearchView";
import JobDetailsView from "@/components/seeker/JobDetailsView";
import SeekerApplicationsView from "@/components/seeker/SeekerApplicationsView";
import SeekerProfileView from "@/components/seeker/SeekerProfileView";
import SavedJobsView from "@/components/seeker/SavedJobsView";

// Employer Views
import EmployerDashboardView from "@/components/employer/EmployerDashboardView";
import ManageJobsView from "@/components/employer/ManageJobsView";
import PostJobView from "@/components/employer/PostJobView";
import ApplicantsManagementView from "@/components/employer/ApplicantsManagementView";
import InterviewManagementView from "@/components/employer/InterviewManagementView";
import CompanyProfileView from "@/components/employer/CompanyProfileView";
import BillingPaymentsView from "@/components/employer/BillingPaymentsView";
import TalentSourcingView from "@/components/employer/TalentSourcingView";

// Communication & Messages
import MessagesView from "@/components/common/MessagesView";

// Admin Views
import AdminDashboardView from "@/components/admin/AdminDashboardView";

function MainContent() {
  const { role, tab, lang } = useApp();

  const renderView = () => {
    // Auth and Guest routes
    if (tab === "landing") return <LandingView />;
    if (tab === "role-selection") return <RoleSelectionView />;
    if (tab === "signin") return <SignInView />;
    if (tab === "register") return <RegisterView />;
    if (tab === "forgot-password") return <ForgotPasswordView />;

    // Shared Messaging (Module 7)
    if (tab === "messages") return <MessagesView />;

    // Shared / Job Seeker views
    if (tab === "search") return <JobSearchView />;
    if (tab === "job-details") return <JobDetailsView />;
    if (tab === "dashboard") return <SeekerDashboardView />;
    if (tab === "applications") return <SeekerApplicationsView />;
    if (tab === "saved") return <SavedJobsView />;
    if (tab === "profile") return <SeekerProfileView />;

    // Employer views
    if (tab === "employer-dashboard") return <EmployerDashboardView />;
    if (tab === "manage-jobs") return <ManageJobsView />;
    if (tab === "post-job") return <PostJobView />;
    if (tab === "applicants") return <ApplicantsManagementView />;
    if (tab === "talent-sourcing") return <TalentSourcingView />;
    if (tab === "interviews") return <InterviewManagementView />;
    if (tab === "company-profile") return <CompanyProfileView />;
    if (tab === "billing" || tab === "pricing") return <BillingPaymentsView />;

    // Admin views
    if (role === "admin" || tab.startsWith("admin-")) {
      return <AdminDashboardView />;
    }

    // Fallback
    return role === "employer" ? (
      <EmployerDashboardView />
    ) : role === "seeker" ? (
      <SeekerDashboardView />
    ) : (
      <LandingView />
    );
  };

  const isPublicLanding = role === "guest" && tab === "landing";

  return (
    <div className="min-h-screen flex flex-col theme-bg theme-text overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0A2540] focus:text-white dark:focus:bg-[#F59E0B] dark:focus:text-[#0B111B] focus:text-xs focus:font-bold focus:shadow-lg"
      >
        {t(lang, "skipToContent")}
      </a>
      <Navbar />

      <div className="flex-1 flex w-full min-w-0">
        {/* Sidebar only shown on desktop for authenticated or dashboard views */}
        {role !== "guest" && <Sidebar />}

        <main
          id="main-content"
          tabIndex={-1}
          className={`flex-1 min-w-0 w-full pb-24 lg:pb-8 focus:outline-none ${
            isPublicLanding ? "" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
          }`}
        >
          <div key={`${role}-${tab}`} className="animate-view-enter">
            {renderView()}
          </div>
        </main>
      </div>

      <MobileBottomNav />
      <Toast />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
