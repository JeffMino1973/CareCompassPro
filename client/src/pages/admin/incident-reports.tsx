import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { IncidentReport } from "@shared/schema";

export default function IncidentReports() {
  const { data: reports, isLoading } = useQuery<IncidentReport[]>({
    queryKey: ['/api/incident-reports'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading incident reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Incident Reports</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage incidents including reportable incidents
          </p>
        </div>
        <Button data-testid="button-create-incident-report">
          <span className="material-icons text-lg mr-2">add</span>
          New Report
        </Button>
      </div>

      {!reports || reports.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">report_problem</span>
            <h3 className="text-lg font-medium mb-2">No incident reports</h3>
            <p className="text-muted-foreground mb-4">
              Create your first incident report to track safety events
            </p>
            <Button data-testid="button-create-first-report">
              <span className="material-icons text-lg mr-2">add</span>
              Create Report
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {reports.map((report) => (
            <Card key={report.id} className="hover-elevate" data-testid={`card-report-${report.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-foreground">
                        {report.incidentType}
                      </CardTitle>
                      {report.isReportableIncident && (
                        <Badge variant="destructive" data-testid="badge-reportable">
                          Reportable
                        </Badge>
                      )}
                    </div>
                    <CardDescription>
                      {new Date(report.incidentDate).toLocaleString()} • Client ID: {report.clientId}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-${report.id}`}>
                      <span className="material-icons text-lg">visibility</span>
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-edit-${report.id}`}>
                      <span className="material-icons text-lg">edit</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{report.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium">{report.location}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Reported By</p>
                    <p className="font-medium">{report.reportedBy}</p>
                  </div>
                  {report.isReportableIncident && report.reportableCategory && (
                    <div>
                      <p className="text-muted-foreground">Category</p>
                      <p className="font-medium">{report.reportableCategory}</p>
                    </div>
                  )}
                  {report.ndisCommissionNotifiedDate && (
                    <div>
                      <p className="text-muted-foreground">NDIS Notified</p>
                      <p className="font-medium">{new Date(report.ndisCommissionNotifiedDate).toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
