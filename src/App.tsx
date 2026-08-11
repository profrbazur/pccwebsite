import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { RouteLoadingFallback } from "@/components/ui/RouteLoadingFallback";

const HomePage = lazy(() => import("@/pages/HomePage").then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("@/pages/about/AboutPage").then((m) => ({ default: m.AboutPage })));
const HistoryPage = lazy(() => import("@/pages/about/HistoryPage").then((m) => ({ default: m.HistoryPage })));
const VisionMissionPage = lazy(() => import("@/pages/about/VisionMissionPage").then((m) => ({ default: m.VisionMissionPage })));
const GovernancePage = lazy(() => import("@/pages/about/GovernancePage").then((m) => ({ default: m.GovernancePage })));
const LeadershipPage = lazy(() => import("@/pages/about/LeadershipPage").then((m) => ({ default: m.LeadershipPage })));
const IdentityPage = lazy(() => import("@/pages/about/IdentityPage").then((m) => ({ default: m.IdentityPage })));
const AcademicsPage = lazy(() => import("@/pages/AcademicsPage").then((m) => ({ default: m.AcademicsPage })));
const ProgramDetailPage = lazy(() => import("@/pages/ProgramDetailPage").then((m) => ({ default: m.ProgramDetailPage })));
const AdmissionsPage = lazy(() => import("@/pages/AdmissionsPage").then((m) => ({ default: m.AdmissionsPage })));
const StudentServicesPage = lazy(() => import("@/pages/StudentServicesPage").then((m) => ({ default: m.StudentServicesPage })));
const ResearchExtensionPage = lazy(() => import("@/pages/ResearchExtensionPage").then((m) => ({ default: m.ResearchExtensionPage })));
const NewsPage = lazy(() => import("@/pages/NewsPage").then((m) => ({ default: m.NewsPage })));
const EventsPage = lazy(() => import("@/pages/EventsPage").then((m) => ({ default: m.EventsPage })));
const ContactPage = lazy(() => import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage").then((m) => ({ default: m.PrivacyPage })));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

const LoginPage = lazy(() => import("@/pages/LoginPage").then((m) => ({ default: m.LoginPage })));
const AuthCallbackPage = lazy(() => import("@/pages/AuthCallbackPage").then((m) => ({ default: m.AuthCallbackPage })));

const PortalLayout = lazy(() => import("@/pages/portal/PortalLayout").then((m) => ({ default: m.PortalLayout })));
const PortalDashboardPage = lazy(() => import("@/pages/portal/PortalDashboardPage").then((m) => ({ default: m.PortalDashboardPage })));
const PortalProfilePage = lazy(() => import("@/pages/portal/PortalProfilePage").then((m) => ({ default: m.PortalProfilePage })));

export default function App() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />

          <Route path="about" element={<AboutPage />} />
          <Route path="about/history" element={<HistoryPage />} />
          <Route path="about/vision-mission" element={<VisionMissionPage />} />
          <Route path="about/governance" element={<GovernancePage />} />
          <Route path="about/leadership" element={<LeadershipPage />} />
          <Route path="about/identity" element={<IdentityPage />} />

          <Route path="academics" element={<AcademicsPage />} />
          <Route path="academics/:slug" element={<ProgramDetailPage />} />

          <Route path="admissions" element={<AdmissionsPage />} />
          <Route path="student-services" element={<StudentServicesPage />} />
          <Route path="research-extension" element={<ResearchExtensionPage />} />

          <Route path="news" element={<NewsPage />} />
          <Route path="events" element={<EventsPage />} />

          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="login" element={<LoginPage />} />
        <Route path="auth/callback" element={<AuthCallbackPage />} />

        <Route
          path="portal"
          element={
            <ProtectedRoute>
              <PortalLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<PortalDashboardPage />} />
          <Route path="dashboard" element={<PortalDashboardPage />} />
          <Route path="profile" element={<PortalProfilePage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
