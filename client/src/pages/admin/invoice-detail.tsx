import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Invoice, InvoiceLineItem, Client } from "@shared/schema";
import { format } from "date-fns";

export default function InvoiceDetail() {
  const [, params] = useRoute("/invoices/:id");
  const invoiceId = params?.id;

  const { data: invoiceData, isLoading } = useQuery<Invoice & { lineItems: InvoiceLineItem[] }>({
    queryKey: [`/api/invoices/${invoiceId}`],
    enabled: !!invoiceId,
  });

  const { data: client } = useQuery<Client>({
    queryKey: [`/api/clients/${invoiceData?.clientId}`],
    enabled: !!invoiceData?.clientId,
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!invoiceData) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">
              receipt_long
            </span>
            <p className="text-muted-foreground">Invoice not found</p>
          </CardContent>
        </Card>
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
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" size="sm" className="mb-2" asChild>
            <Link href="/invoices">
              <span className="material-icons text-lg mr-2">arrow_back</span>
              Back to Invoices
            </Link>
          </Button>
          <h1 className="text-3xl font-medium text-foreground">Invoice #{invoiceData.invoiceNumber}</h1>
          <p className="text-muted-foreground mt-1">
            Issued {format(new Date(invoiceData.issueDate), "PPP")}
          </p>
        </div>
        <div className="flex gap-2">
          <Badge className={getStatusColor(invoiceData.status)} data-testid="badge-status">
            {invoiceData.status}
          </Badge>
          <Button variant="outline" size="sm" data-testid="button-print">
            <span className="material-icons text-lg mr-2">print</span>
            Print
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Bill To</label>
              <p className="text-foreground font-medium">{client?.fullName || "Loading..."}</p>
              {client && (
                <>
                  <p className="text-sm text-muted-foreground">{client.email}</p>
                  <p className="text-sm text-muted-foreground">{client.phoneNumber}</p>
                </>
              )}
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Invoice Number</label>
              <p className="text-foreground font-medium">{invoiceData.invoiceNumber}</p>
              
              <label className="text-sm text-muted-foreground mt-3 block">Due Date</label>
              <p className="text-foreground font-medium">{format(new Date(invoiceData.dueDate), "PPP")}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Line Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground border-b pb-2">
              <div className="col-span-6">Description</div>
              <div className="col-span-2 text-right">Quantity</div>
              <div className="col-span-2 text-right">Rate</div>
              <div className="col-span-2 text-right">Total</div>
            </div>
            
            {invoiceData.lineItems?.map((item, index) => (
              <div key={item.id} className="grid grid-cols-12 gap-2 text-sm" data-testid={`line-item-${index}`}>
                <div className="col-span-6 text-foreground">{item.description}</div>
                <div className="col-span-2 text-right text-foreground">{item.quantity}</div>
                <div className="col-span-2 text-right text-foreground">${item.unitPrice.toFixed(2)}</div>
                <div className="col-span-2 text-right text-foreground font-medium">
                  ${(item.quantity * item.unitPrice).toFixed(2)}
                </div>
              </div>
            ))}

            <div className="border-t pt-4 mt-4">
              <div className="flex justify-end">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-3xl font-semibold text-foreground" data-testid="text-total">
                    ${Number(invoiceData.total ?? 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
