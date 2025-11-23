import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import type { Client, Invoice, Appointment, Document } from "@shared/schema";

export default function ClientDashboard() {
  const { user } = useAuth();

  const { data: clientProfile, isLoading: profileLoading } = useQuery<Client>({
    queryKey: ["/api/client/profile"],
  });

  const { data: upcomingAppointments, isLoading: appointmentsLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/client/appointments/upcoming"],
  });

  const { data: recentInvoices, isLoading: invoicesLoading } = useQuery<Invoice[]>({
    queryKey: ["/api/client/invoices/recent"],
  });

  const { data: recentDocuments, isLoading: documentsLoading } = useQuery<Document[]>({
    queryKey: ["/api/client/documents/recent"],
  });

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Welcome Banner */}
      <Card className="bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle className="text-2xl">
            Welcome back, {user?.firstName || "there"}!
          </CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Here's an overview of your support information
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
              <span className="material-icons text-primary">event</span>
            </div>
          </CardHeader>
          <CardContent>
            {appointmentsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-3xl font-medium">
                {upcomingAppointments?.length || 0}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Outstanding Invoices</CardTitle>
              <span className="material-icons text-primary">receipt</span>
            </div>
          </CardHeader>
          <CardContent>
            {invoicesLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-3xl font-medium">
                {recentInvoices?.filter(inv => inv.status === 'pending').length || 0}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Documents</CardTitle>
              <span className="material-icons text-primary">folder</span>
            </div>
          </CardHeader>
          <CardContent>
            {documentsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-3xl font-medium">
                {recentDocuments?.length || 0}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Appointments</CardTitle>
            <Link href="/my-appointments">
              <Button variant="ghost" size="sm" data-testid="link-view-all-appointments">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {appointmentsLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : upcomingAppointments && upcomingAppointments.length > 0 ? (
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 3).map((appointment) => (
                  <div key={appointment.id} className="p-4 rounded-lg border border-border">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-medium">{appointment.title}</p>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        appointment.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : appointment.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {appointment.status}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <span className="material-icons text-base">event</span>
                        {new Date(appointment.startTime).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-icons text-base">schedule</span>
                        {new Date(appointment.startTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                    {appointment.location && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                        <span className="material-icons text-base">place</span>
                        {appointment.location}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <span className="material-icons text-4xl mb-2 block opacity-50">event_available</span>
                <p>No upcoming appointments</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Invoices</CardTitle>
            <Link href="/my-invoices">
              <Button variant="ghost" size="sm" data-testid="link-view-all-invoices">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {invoicesLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : recentInvoices && recentInvoices.length > 0 ? (
              <div className="space-y-3">
                {recentInvoices.slice(0, 3).map((invoice) => (
                  <Link key={invoice.id} href={`/my-invoices/${invoice.id}`}>
                    <div className="p-4 rounded-lg border border-border hover-elevate active-elevate-2">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{invoice.invoiceNumber}</p>
                        <div className={`px-2 py-1 rounded text-xs font-medium ${
                          invoice.status === 'paid' 
                            ? 'bg-green-100 text-green-800' 
                            : invoice.status === 'overdue'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {invoice.status}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {new Date(invoice.issueDate).toLocaleDateString()}
                        </span>
                        <span className="font-medium text-lg">${invoice.total}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <span className="material-icons text-4xl mb-2 block opacity-50">receipt_long</span>
                <p>No invoices yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and requests</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          <Link href="/profile">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2" data-testid="button-view-profile">
              <span className="material-icons text-2xl">person</span>
              <span>View My Profile</span>
            </Button>
          </Link>
          <Link href="/my-documents">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2" data-testid="button-view-documents">
              <span className="material-icons text-2xl">folder</span>
              <span>My Documents</span>
            </Button>
          </Link>
          <Link href="/support-requests">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2" data-testid="button-support-request">
              <span className="material-icons text-2xl">help</span>
              <span>Support Request</span>
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
