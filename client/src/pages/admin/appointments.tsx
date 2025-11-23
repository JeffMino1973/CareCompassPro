import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Appointment } from "@shared/schema";
import { format } from "date-fns";

export default function Appointments() {
  const { data: appointments, isLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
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
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Appointments</h1>
          <p className="text-muted-foreground mt-1">
            Schedule and manage client appointments
          </p>
        </div>
        <Button data-testid="button-new-appointment">
          <span className="material-icons text-lg mr-2">add</span>
          New Appointment
        </Button>
      </div>

      <div className="grid gap-4">
        {!appointments || appointments.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                event
              </span>
              <p className="text-muted-foreground mb-4">No appointments scheduled</p>
              <Button data-testid="button-schedule-first">
                Schedule First Appointment
              </Button>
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
                        {format(new Date(appt.startTime), "PPP p")}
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
                      <div>
                        <span className="text-muted-foreground">Location:</span>{" "}
                        <span className="text-foreground">{appt.location}</span>
                      </div>
                    )}
                    {appt.notes && (
                      <div>
                        <span className="text-muted-foreground">Notes:</span>{" "}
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
