import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ConsentForm } from "@shared/schema";

export default function ConsentForms() {
  const { data: forms, isLoading } = useQuery<ConsentForm[]>({
    queryKey: ['/api/consent-forms'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading consent forms...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Consent Forms</h1>
          <p className="text-muted-foreground mt-1">
            Manage participant consent for various activities
          </p>
        </div>
        <Button data-testid="button-create-consent-form">
          <span className="material-icons text-lg mr-2">add</span>
          New Consent
        </Button>
      </div>

      {!forms || forms.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">how_to_reg</span>
            <h3 className="text-lg font-medium mb-2">No consent forms</h3>
            <p className="text-muted-foreground mb-4">
              Create your first consent form to document participant permissions
            </p>
            <Button data-testid="button-create-first-form">
              <span className="material-icons text-lg mr-2">add</span>
              Create Form
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {forms.map((form) => (
            <Card key={form.id} className="hover-elevate" data-testid={`card-form-${form.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-foreground">
                        {form.consentType}
                      </CardTitle>
                      {form.consentGiven ? (
                        <Badge variant="default" data-testid="badge-granted">Granted</Badge>
                      ) : (
                        <Badge variant="secondary" data-testid="badge-declined">Declined</Badge>
                      )}
                    </div>
                    <CardDescription>
                      Signed: {form.consentDate ? new Date(form.consentDate).toLocaleDateString() : 'Not signed'} • Client ID: {form.clientId}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-${form.id}`}>
                      <span className="material-icons text-lg">visibility</span>
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-edit-${form.id}`}>
                      <span className="material-icons text-lg">edit</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{form.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Guardian Name</p>
                    <p className="font-medium">{form.guardianName || 'Self'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Valid Until</p>
                    <p className="font-medium">{form.expiryDate ? new Date(form.expiryDate).toLocaleDateString() : 'No expiry'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Guardian Relationship</p>
                    <p className="font-medium">{form.guardianRelationship || 'N/A'}</p>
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
