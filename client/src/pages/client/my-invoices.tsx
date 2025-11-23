import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { Invoice } from "@shared/schema";
import { format } from "date-fns";

export default function MyInvoices() {
  const { data: invoices, isLoading } = useQuery<Invoice[]>({
    queryKey: ["/api/client/invoices/recent"],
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
      case "paid":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "overdue":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-foreground">My Invoices</h1>
        <p className="text-muted-foreground mt-1">
          View and manage your service invoices
        </p>
      </div>

      <div className="grid gap-4">
        {!invoices || invoices.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                receipt_long
              </span>
              <p className="text-muted-foreground">No invoices yet</p>
            </CardContent>
          </Card>
        ) : (
          invoices.map((invoice) => (
            <Card key={invoice.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">
                      Invoice #{invoice.invoiceNumber}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Issued {format(new Date(invoice.issueDate), "PPP")}
                    </p>
                  </div>
                  <Badge className={getStatusColor(invoice.status)} data-testid={`badge-${invoice.id}`}>
                    {invoice.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      Due: {format(new Date(invoice.dueDate), "PPP")}
                    </p>
                    <p className="text-2xl font-semibold text-foreground">
                      ${invoice.totalAmount.toFixed(2)}
                    </p>
                  </div>
                  <Button variant="outline" data-testid={`button-view-${invoice.id}`} asChild>
                    <Link href={`/my-invoices/${invoice.id}`}>
                      <span className="material-icons text-lg mr-2">visibility</span>
                      View Details
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
