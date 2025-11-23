import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Appointment } from "@shared/schema";
import { format } from "date-fns";

export default function MyAppointments() {
  const { data: appointments, isLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/client/appointments/upcoming"],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "completed":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "cancelled":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-foreground">My Appointments</h1>
        <p className="text-muted-foreground mt-1">
          View your upcoming support sessions
        </p>
      </div>

      <div className="grid gap-4">
        {!appointments || appointments.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                event
              </span>
              <p className="text-muted-foreground">No upcoming appointments</p>
            </CardContent>
          </Card>
        ) : (
          appointments.map((appt) => (
            <Card key={appt.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <span className="material-icons text-4xl text-primary">
                      event
                    </span>
                    <div>
                      <CardTitle className="text-foreground">{appt.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {format(new Date(appt.startTime), "EEEE, MMMM d, yyyy 'at' h:mm a")}
                      </p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(appt.status)} data-testid={`badge-${appt.id}`}>
                    {appt.status}
                  </Badge>
                </div>
              </CardHeader>
              {(appt.location || appt.notes) && (
                <CardContent>
                  <div className="space-y-2 text-sm">
                    {appt.location && (
                      <div className="flex items-start gap-2">
                        <span className="material-icons text-lg text-muted-foreground">place</span>
                        <span className="text-foreground">{appt.location}</span>
                      </div>
                    )}
                    {appt.notes && (
                      <div className="flex items-start gap-2">
                        <span className="material-icons text-lg text-muted-foreground">notes</span>
                        <span className="text-foreground">{appt.notes}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
