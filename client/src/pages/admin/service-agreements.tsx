import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { ServiceAgreement } from "@shared/schema";

export default function ServiceAgreements() {
  const { data: agreements, isLoading } = useQuery<ServiceAgreement[]>({
    queryKey: ['/api/service-agreements'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading service agreements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Service Agreements</h1>
          <p className="text-muted-foreground mt-1">
            Manage NDIS service agreements with participants
          </p>
        </div>
        <Button data-testid="button-create-service-agreement">
          <span className="material-icons text-lg mr-2">add</span>
          New Agreement
        </Button>
      </div>

      {!agreements || agreements.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">description</span>
            <h3 className="text-lg font-medium mb-2">No service agreements yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first NDIS service agreement to get started
            </p>
            <Button data-testid="button-create-first-agreement">
              <span className="material-icons text-lg mr-2">add</span>
              Create Agreement
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {agreements.map((agreement) => (
            <Card key={agreement.id} className="hover-elevate" data-testid={`card-agreement-${agreement.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-foreground">
                      Agreement #{agreement.agreementNumber}
                    </CardTitle>
                    <CardDescription>
                      Client ID: {agreement.clientId} • Start: {new Date(agreement.startDate).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-${agreement.id}`}>
                      <span className="material-icons text-lg">visibility</span>
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-edit-${agreement.id}`}>
                      <span className="material-icons text-lg">edit</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">End Date</p>
                    <p className="font-medium">{agreement.endDate ? new Date(agreement.endDate).toLocaleDateString() : 'Ongoing'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Funding Source</p>
                    <p className="font-medium">{agreement.fundingSource || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Review Date</p>
                    <p className="font-medium">{agreement.reviewDate ? new Date(agreement.reviewDate).toLocaleDateString() : 'Not set'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Services</p>
                    <p className="font-medium">{Array.isArray(agreement.servicesProvided) ? agreement.servicesProvided.length : 0} services</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
