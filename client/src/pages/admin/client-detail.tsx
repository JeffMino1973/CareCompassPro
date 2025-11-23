import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Client, IntakeForm, Invoice, NdisPlan, Document, Appointment } from "@shared/schema";
import { format } from "date-fns";

export default function ClientDetail() {
  const [, params] = useRoute("/clients/:id");
  const clientId = params?.id;

  const { data: client, isLoading } = useQuery<Client>({
    queryKey: [`/api/clients/${clientId}`],
    enabled: !!clientId,
  });

  const { data: intakeForms } = useQuery<IntakeForm[]>({
    queryKey: [`/api/intake-forms/client/${clientId}`],
    enabled: !!clientId,
  });

  const { data: invoices } = useQuery<Invoice[]>({
    queryKey: [`/api/invoices/client/${clientId}`],
    enabled: !!clientId,
  });

  const { data: ndisPlans } = useQuery<NdisPlan[]>({
    queryKey: [`/api/ndis-plans/client/${clientId}`],
    enabled: !!clientId,
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!client) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">
              person_off
            </span>
            <p className="text-muted-foreground">Client not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const activePlan = ndisPlans?.find(plan => plan.isActive);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" size="sm" className="mb-2" asChild>
            <Link href="/clients">
              <span className="material-icons text-lg mr-2">arrow_back</span>
              Back to Clients
            </Link>
          </Button>
          <h1 className="text-3xl font-medium text-foreground">{client.fullName}</h1>
        </div>
        <Badge className={client.status === "active" ? "bg-green-500/10 text-green-600" : ""}>
          {client.status}
        </Badge>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="ndis" data-testid="tab-ndis">NDIS Plans</TabsTrigger>
          <TabsTrigger value="invoices" data-testid="tab-invoices">Invoices</TabsTrigger>
          <TabsTrigger value="intake" data-testid="tab-intake">Intake Forms</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Phone</label>
                  <p className="text-foreground">{client.phone || "Not provided"}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Date of Birth</label>
                  <p className="text-foreground">
                    {client.dateOfBirth ? format(new Date(client.dateOfBirth), "PPP") : "Not provided"}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Address</label>
                  <p className="text-foreground">{client.address || "Not provided"}</p>
                </div>
                {client.ndisNumber && (
                  <div>
                    <label className="text-sm text-muted-foreground">NDIS Number</label>
                    <p className="text-foreground font-mono">{client.ndisNumber}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {client.emergencyContactName ? (
                  <>
                    <div>
                      <label className="text-sm text-muted-foreground">Name</label>
                      <p className="text-foreground">{client.emergencyContactName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Phone</label>
                      <p className="text-foreground">{client.emergencyContactPhone}</p>
                    </div>
                    {client.emergencyContactRelation && (
                      <div>
                        <label className="text-sm text-muted-foreground">Relationship</label>
                        <p className="text-foreground">{client.emergencyContactRelation}</p>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-muted-foreground">No emergency contact on file</p>
                )}
              </CardContent>
            </Card>
          </div>

        </TabsContent>

        <TabsContent value="ndis" className="space-y-4">
          {activePlan && (
            <Card className="border-primary">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle>Active NDIS Plan</CardTitle>
                  <Badge className="bg-green-500/10 text-green-600">Active</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Plan Number</label>
                    <p className="text-foreground font-mono">{activePlan.planNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Plan Manager</label>
                    <p className="text-foreground">{activePlan.planManager || "Self-managed"}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Start Date</label>
                    <p className="text-foreground">
                      {activePlan.startDate ? format(new Date(activePlan.startDate), "PPP") : "Not specified"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">End Date</label>
                    <p className="text-foreground">
                      {activePlan.endDate ? format(new Date(activePlan.endDate), "PPP") : "Not specified"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          {(!ndisPlans || ndisPlans.length === 0) && (
            <Card>
              <CardContent className="py-12 text-center">
                <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                  description
                </span>
                <p className="text-muted-foreground">No NDIS plans on file</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          {invoices && invoices.length > 0 ? (
            invoices.map((invoice) => (
              <Card key={invoice.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>Invoice #{invoice.invoiceNumber}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Issued {format(new Date(invoice.issueDate), "PPP")}
                      </p>
                    </div>
                    <Badge>{invoice.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-semibold">${Number(invoice.total ?? 0).toFixed(2)}</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/invoices/${invoice.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                  receipt_long
                </span>
                <p className="text-muted-foreground">No invoices yet</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="intake" className="space-y-4">
          {intakeForms && intakeForms.length > 0 ? (
            intakeForms.map((form) => (
              <Card key={form.id}>
                <CardHeader>
                  <CardTitle>Intake Form</CardTitle>
                  {form.createdAt && (
                    <p className="text-sm text-muted-foreground">
                      Submitted {format(new Date(form.createdAt), "PPP")}
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Intake form completed</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                  assignment
                </span>
                <p className="text-muted-foreground">No intake forms on file</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
