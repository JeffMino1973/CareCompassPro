import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { IntakeForm } from "@shared/schema";
import { format } from "date-fns";

export default function Intakes() {
  const { data: intakeForms, isLoading } = useQuery<IntakeForm[]>({
    queryKey: ["/api/intake-forms"],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Intake Forms</h1>
          <p className="text-muted-foreground mt-1">
            View and manage all client intake forms
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {!intakeForms || intakeForms.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                description
              </span>
              <p className="text-muted-foreground">No intake forms yet</p>
            </CardContent>
          </Card>
        ) : (
          intakeForms.map((form) => (
            <Card key={form.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">
                      {form.clientName}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Submitted {format(new Date(form.createdAt), "PPP")}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid={`button-view-${form.id}`}
                  >
                    <span className="material-icons text-lg mr-2">visibility</span>
                    View Details
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Email:</span>{" "}
                    <span className="text-foreground">{form.email}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>{" "}
                    <span className="text-foreground">{form.phoneNumber}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Address:</span>{" "}
                    <span className="text-foreground">{form.address}</span>
                  </div>
                  {form.ndisNumber && (
                    <div>
                      <span className="text-muted-foreground">NDIS #:</span>{" "}
                      <span className="text-foreground">{form.ndisNumber}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
