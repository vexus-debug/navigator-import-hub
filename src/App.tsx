import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { PublicAuthProvider } from "@/hooks/usePublicAuth";
import { PublicLayout } from "@/components/public/PublicLayout";

import NotFound from "./pages/NotFound";

// Public marketing site
import PublicHome from "./pages/public/Home";
import PublicAbout from "./pages/public/About";
import PublicServices from "./pages/public/Services";
import PublicGallery from "./pages/public/Gallery";
import PublicProcess from "./pages/public/Process";
import PublicForClinicians from "./pages/public/ForClinicians";
import PublicContact from "./pages/public/Contact";
import PublicLogin from "./pages/public/Login";
import PublicRegister from "./pages/public/Register";
import PublicAccount from "./pages/public/Account";
import PublicSubmitCase from "./pages/public/SubmitCase";
import PublicTrackCase from "./pages/public/TrackCase";
import LdSubmissionsPage from "./pages/lab-dashboard/LdSubmissionsPage";
import LdSubmissionDetailPage from "./pages/lab-dashboard/LdSubmissionDetailPage";


// Lab Dashboard
import { LabDashboardLayout } from "./components/lab-dashboard/LabDashboardLayout";
import LabLogin from "./pages/lab-dashboard/LabLogin";
import LdHomePage from "./pages/lab-dashboard/LdHomePage";
import LdCasesPage from "./pages/lab-dashboard/LdCasesPage";
import LdClientsPage from "./pages/lab-dashboard/LdClientsPage";
import LdStaffPage from "./pages/lab-dashboard/LdStaffPage";
import LdWorkTypesPage from "./pages/lab-dashboard/LdWorkTypesPage";
import LdInvoicesPage from "./pages/lab-dashboard/LdInvoicesPage";
import LdPaymentsPage from "./pages/lab-dashboard/LdPaymentsPage";
import LdSettingsPage from "./pages/lab-dashboard/LdSettingsPage";
import LdInventoryPage from "./pages/lab-dashboard/LdInventoryPage";
import LdAnalyticsPage from "./pages/lab-dashboard/LdAnalyticsPage";
import LdNotificationsPage from "./pages/lab-dashboard/LdNotificationsPage";
import LdAuditLogPage from "./pages/lab-dashboard/LdAuditLogPage";
import LdCaseDetailPage from "./pages/lab-dashboard/LdCaseDetailPage";
import LdClientStatementsPage from "./pages/lab-dashboard/LdClientStatementsPage";
import LdCreditNotesPage from "./pages/lab-dashboard/LdCreditNotesPage";
import LdTechPerformancePage from "./pages/lab-dashboard/LdTechPerformancePage";
import LdReportsPage from "./pages/lab-dashboard/LdReportsPage";
import LdRecurringOrdersPage from "./pages/lab-dashboard/LdRecurringOrdersPage";
import LdCalendarPage from "./pages/lab-dashboard/LdCalendarPage";
import LdExternalLabsPage from "./pages/lab-dashboard/LdExternalLabsPage";
import LdShipmentsPage from "./pages/lab-dashboard/LdShipmentsPage";
import LdEquipmentPage from "./pages/lab-dashboard/LdEquipmentPage";
import LdClientPricesPage from "./pages/lab-dashboard/LdClientPricesPage";
import LdWarrantiesPage from "./pages/lab-dashboard/LdWarrantiesPage";
import LdCommunicationsPage from "./pages/lab-dashboard/LdCommunicationsPage";
import LdShadeLibraryPage from "./pages/lab-dashboard/LdShadeLibraryPage";
import LdSkillsMatrixPage from "./pages/lab-dashboard/LdSkillsMatrixPage";
import LdDispatchPage from "./pages/lab-dashboard/LdDispatchPage";
import LdExpensesPage from "./pages/lab-dashboard/LdExpensesPage";
import LdExternalLabPaymentsPage from "./pages/lab-dashboard/LdExternalLabPaymentsPage";
import LdCreateAccountPage from "./pages/lab-dashboard/LdCreateAccountPage";
import LdSalaryAllocationPage from "./pages/lab-dashboard/LdSalaryAllocationPage";
import LdProductionPage from "./pages/lab-dashboard/LdProductionPage";
import LdStageRatesPage from "./pages/lab-dashboard/LdStageRatesPage";
import LdPayrollPage from "./pages/lab-dashboard/LdPayrollPage";

const queryClient = new QueryClient();

const ProtectedLabDashboard = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>
    <LabDashboardLayout>{children}</LabDashboardLayout>
  </ProtectedRoute>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <PublicAuthProvider>
        <AuthProvider>
          <Routes>
            {/* Public front-facing site */}
            <Route path="/" element={<PublicLayout><PublicHome /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><PublicAbout /></PublicLayout>} />
            <Route path="/services" element={<PublicLayout><PublicServices /></PublicLayout>} />
            <Route path="/gallery" element={<PublicLayout><PublicGallery /></PublicLayout>} />
            <Route path="/process" element={<PublicLayout><PublicProcess /></PublicLayout>} />
            <Route path="/for-clinicians" element={<PublicLayout><PublicForClinicians /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><PublicContact /></PublicLayout>} />
            <Route path="/login" element={<PublicLayout><PublicLogin /></PublicLayout>} />
            <Route path="/register" element={<PublicLayout><PublicRegister /></PublicLayout>} />
            <Route path="/account" element={<PublicLayout><PublicAccount /></PublicLayout>} />
            <Route path="/submit-case" element={<PublicSubmitCase />} />
            <Route path="/track-case" element={<PublicLayout><PublicTrackCase /></PublicLayout>} />

            {/* Internal lab management */}
            <Route path="/lab-login" element={<LabLogin />} />


            <Route path="/lab-dashboard" element={<ProtectedLabDashboard><LdHomePage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/submissions" element={<ProtectedLabDashboard><LdSubmissionsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/submissions/:submissionId" element={<ProtectedLabDashboard><LdSubmissionDetailPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/cases" element={<ProtectedLabDashboard><LdCasesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/cases/:caseId" element={<ProtectedLabDashboard><LdCaseDetailPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/clients" element={<ProtectedLabDashboard><LdClientsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/staff" element={<ProtectedLabDashboard><LdStaffPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/work-types" element={<ProtectedLabDashboard><LdWorkTypesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/invoices" element={<ProtectedLabDashboard><LdInvoicesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/payments" element={<ProtectedLabDashboard><LdPaymentsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/settings" element={<ProtectedLabDashboard><LdSettingsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/production" element={<ProtectedLabDashboard><LdProductionPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/stage-rates" element={<ProtectedLabDashboard><LdStageRatesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/payroll" element={<ProtectedLabDashboard><LdPayrollPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/inventory" element={<ProtectedLabDashboard><LdInventoryPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/analytics" element={<ProtectedLabDashboard><LdAnalyticsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/notifications" element={<ProtectedLabDashboard><LdNotificationsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/audit-log" element={<ProtectedLabDashboard><LdAuditLogPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/statements" element={<ProtectedLabDashboard><LdClientStatementsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/credit-notes" element={<ProtectedLabDashboard><LdCreditNotesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/performance" element={<ProtectedLabDashboard><LdTechPerformancePage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/reports" element={<ProtectedLabDashboard><LdReportsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/recurring" element={<ProtectedLabDashboard><LdRecurringOrdersPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/calendar" element={<ProtectedLabDashboard><LdCalendarPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/external-labs" element={<ProtectedLabDashboard><LdExternalLabsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/shipments" element={<ProtectedLabDashboard><LdShipmentsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/equipment" element={<ProtectedLabDashboard><LdEquipmentPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/prices" element={<ProtectedLabDashboard><LdClientPricesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/warranties" element={<ProtectedLabDashboard><LdWarrantiesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/communications" element={<ProtectedLabDashboard><LdCommunicationsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/shades" element={<ProtectedLabDashboard><LdShadeLibraryPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/skills" element={<ProtectedLabDashboard><LdSkillsMatrixPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/dispatch" element={<ProtectedLabDashboard><LdDispatchPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/expenses" element={<ProtectedLabDashboard><LdExpensesPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/external-lab-payments" element={<ProtectedLabDashboard><LdExternalLabPaymentsPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/create-account" element={<ProtectedLabDashboard><LdCreateAccountPage /></ProtectedLabDashboard>} />
            <Route path="/lab-dashboard/salary" element={<ProtectedLabDashboard><LdSalaryAllocationPage /></ProtectedLabDashboard>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
        </PublicAuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
