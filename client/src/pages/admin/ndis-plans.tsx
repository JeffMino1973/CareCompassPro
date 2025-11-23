import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { NdisPlan } from "@shared/schema";
import { format } from "date-fns";

export default function NdisPlans() {
  const { data: plans, isLoading } = useQuery<NdisPlan[]>({
    queryKey: ["/api/ndis-plans"],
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
          <h1 className="text-3xl font-medium text-foreground">NDIS Plans</h1>
          <p className="text-muted-foreground mt-1">
            Manage NDIS plans and funding for clients
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {!plans || plans.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                folder_open
              </span>
              <p className="text-muted-foreground">No NDIS plans yet</p>
            </CardContent>
          </Card>
        ) : (
          plans.map((plan) => (
            <Card key={plan.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">
                      Plan #{plan.planNumber}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {format(new Date(plan.startDate), "PPP")} - {format(new Date(plan.endDate), "PPP")}
                    </p>
                  </div>
                  <Badge className={plan.isActive ? "bg-green-500/10 text-green-600" : ""} data-testid={`badge-${plan.id}`}>
                    {plan.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {plan.planManager && (
                    <div>
                      <span className="text-muted-foreground">Plan Manager:</span>{" "}
                      <span className="text-foreground">{plan.planManager}</span>
                    </div>
                  )}
                  {plan.supportCoordinator && (
                    <div>
                      <span className="text-muted-foreground">Support Coordinator:</span>{" "}
                      <span className="text-foreground">{plan.supportCoordinator}</span>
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
