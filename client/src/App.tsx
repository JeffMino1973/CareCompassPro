import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import AdminDashboard from "@/pages/admin/dashboard";
import ClientDashboard from "@/pages/client/dashboard";
import Clients from "@/pages/admin/clients";
import NewClient from "@/pages/admin/new-client";
import ClientDetail from "@/pages/admin/client-detail";
import Intakes from "@/pages/admin/intakes";
import Invoices from "@/pages/admin/invoices";
import NewInvoice from "@/pages/admin/new-invoice";
import InvoiceDetail from "@/pages/admin/invoice-detail";
import NdisPlans from "@/pages/admin/ndis-plans";
import Documents from "@/pages/admin/documents";
import Appointments from "@/pages/admin/appointments";
import Templates from "@/pages/admin/templates";
import NDISCompliance from "@/pages/admin/ndis-compliance";
import ServiceAgreements from "@/pages/admin/service-agreements";
import IncidentReports from "@/pages/admin/incident-reports";
import RiskAssessments from "@/pages/admin/risk-assessments";
import ProgressNotes from "@/pages/admin/progress-notes";
import ConsentForms from "@/pages/admin/consent-forms";
import FeedbackComplaints from "@/pages/admin/feedback-complaints";
import TaxReceipts from "@/pages/admin/tax-receipts";
import ClientProfile from "@/pages/client/profile";
import MyInvoices from "@/pages/client/my-invoices";
import MyAppointments from "@/pages/client/my-appointments";
import MyDocuments from "@/pages/client/my-documents";
import SupportRequests from "@/pages/client/support-requests";

function Router() {
  const { isAuthenticated, isLoading, isAdmin } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          {isAdmin ? (
            <>
              <Route path="/" component={AdminDashboard} />
              <Route path="/clients" component={Clients} />
              <Route path="/clients/new" component={NewClient} />
              <Route path="/clients/:id" component={ClientDetail} />
              <Route path="/intakes" component={Intakes} />
              <Route path="/invoices" component={Invoices} />
              <Route path="/invoices/new" component={NewInvoice} />
              <Route path="/invoices/:id" component={InvoiceDetail} />
              <Route path="/ndis-plans" component={NdisPlans} />
              <Route path="/ndis-compliance" component={NDISCompliance} />
              <Route path="/service-agreements" component={ServiceAgreements} />
              <Route path="/incident-reports" component={IncidentReports} />
              <Route path="/risk-assessments" component={RiskAssessments} />
              <Route path="/progress-notes" component={ProgressNotes} />
              <Route path="/consent-forms" component={ConsentForms} />
              <Route path="/feedback-complaints" component={FeedbackComplaints} />
              <Route path="/tax-receipts" component={TaxReceipts} />
              <Route path="/documents" component={Documents} />
              <Route path="/appointments" component={Appointments} />
              <Route path="/templates" component={Templates} />
            </>
          ) : (
            <>
              <Route path="/" component={ClientDashboard} />
              <Route path="/profile" component={ClientProfile} />
              <Route path="/my-appointments" component={MyAppointments} />
              <Route path="/my-invoices" component={MyInvoices} />
              <Route path="/my-invoices/:id" component={InvoiceDetail} />
              <Route path="/my-documents" component={MyDocuments} />
              <Route path="/support-requests" component={SupportRequests} />
            </>
          )}
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { isAuthenticated } = useAuth();

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  if (!isAuthenticated) {
    return <Router />;
  }

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b border-border bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
          </header>
          <main className="flex-1 overflow-auto bg-background">
            <Router />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
