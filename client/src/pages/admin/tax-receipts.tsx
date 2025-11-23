import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, FileText, Calendar, DollarSign, Tag, Trash2, Edit, Download } from "lucide-react";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { TaxReceipt, InsertTaxReceipt } from "@shared/schema";
import { taxExpenseCategories } from "@shared/schema";

const uploadFormSchema = z.object({
  expenseDate: z.string().min(1, "Expense date is required"),
  amount: z.string().min(1, "Amount is required").refine(val => parseFloat(val) > 0, "Amount must be greater than 0"),
  category: z.enum(taxExpenseCategories),
  gstIncluded: z.boolean().default(false),
  withholdingRate: z.string().optional(),
  notes: z.string().optional(),
  documentId: z.string().min(1, "Please upload a receipt first"),
});

type UploadFormData = z.infer<typeof uploadFormSchema>;

const categoryLabels: Record<string, string> = {
  travel_local: "Local Travel",
  travel_interstate: "Interstate Travel",
  parking_tolls: "Parking & Tolls",
  vehicle_expense: "Vehicle Expenses",
  phone_internet: "Phone & Internet",
  professional_development: "Professional Development",
  compliance_checks: "Compliance Checks (WWC, Police Check)",
  licencing_registration: "Licensing & Registration",
  ppe_supplies: "PPE & Supplies",
  admin_office: "Admin & Office",
  marketing: "Marketing",
  insurance: "Insurance",
  subscriptions: "Subscriptions",
  software: "Software",
  other: "Other",
};

export default function TaxReceiptsPage() {
  const { toast } = useToast();
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ fileName: string; documentId: string } | null>(null);

  const { data: receipts = [], isLoading } = useQuery<TaxReceipt[]>({
    queryKey: ["/api/tax-receipts"],
  });

  const form = useForm<UploadFormData>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      expenseDate: new Date().toISOString().split('T')[0],
      amount: "",
      category: "other",
      gstIncluded: false,
      withholdingRate: "20.00",
      notes: "",
      documentId: "",
    },
  });

  const createReceiptMutation = useMutation({
    mutationFn: async (data: Omit<InsertTaxReceipt, 'uploadedByAdminId'>) => {
      return await apiRequest("/api/tax-receipts", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tax-receipts"] });
      toast({
        title: "Success",
        description: "Tax receipt uploaded successfully",
      });
      setIsUploadDialogOpen(false);
      setUploadedFile(null);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to upload tax receipt",
        variant: "destructive",
      });
    },
  });

  const deleteReceiptMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/tax-receipts/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tax-receipts"] });
      toast({
        title: "Success",
        description: "Tax receipt deleted successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete tax receipt",
        variant: "destructive",
      });
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const uploadResponse = await fetch('/api/objects/upload', {
        method: 'POST',
      });
      const { uploadURL } = await uploadResponse.json();

      await fetch(uploadURL, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      const aclResponse = await fetch('/api/documents/upload', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ documentURL: uploadURL }),
      });
      
      if (!aclResponse.ok) {
        throw new Error('Failed to set document ACL');
      }

      const { objectPath } = await aclResponse.json();

      const documentResponse = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
          fileSize: file.size,
          objectPath: objectPath,
          clientId: null,
          uploadedByUserId: null,
          category: 'other',
          documentScope: 'tax_receipt',
          description: 'Tax receipt document',
        }),
      });

      if (!documentResponse.ok) {
        const errorText = await documentResponse.text();
        console.error('Document creation failed:', errorText);
        throw new Error('Failed to create document record');
      }

      const document = await documentResponse.json();

      setUploadedFile({
        fileName: file.name,
        documentId: document.id,
      });

      form.setValue('documentId', document.id);

      toast({
        title: "File uploaded",
        description: `${file.name} uploaded successfully`,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload file. Please try again.",
        variant: "destructive",
      });
    }
  };

  const onSubmit = (data: UploadFormData) => {
    createReceiptMutation.mutate({
      documentId: data.documentId,
      expenseDate: new Date(data.expenseDate),
      amount: data.amount,
      category: data.category,
      gstIncluded: data.gstIncluded,
      withholdingRate: data.withholdingRate || "20.00",
      notes: data.notes,
    });
  };

  const totalExpenses = receipts.reduce((sum, r) => sum + parseFloat(r.amount), 0);
  const totalGst = receipts.filter(r => r.gstIncluded).reduce((sum, r) => sum + (parseFloat(r.amount) * 0.1), 0);
  const estimatedTaxWithheld = receipts.reduce((sum, r) => {
    const rate = parseFloat(r.withholdingRate || "20") / 100;
    return sum + (parseFloat(r.amount) * rate);
  }, 0);

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold text-foreground" data-testid="page-title">Tax Receipts</h1>
          <p className="text-muted-foreground mt-1">Track business expenses and receipts for tax time</p>
        </div>
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-upload-receipt">
              <Plus className="mr-2 h-4 w-4" />
              Upload Receipt
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload Tax Receipt</DialogTitle>
              <DialogDescription>
                Upload a receipt and add expense details for tax tracking
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                  <Input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileUpload}
                    data-testid="input-file-upload"
                    className="cursor-pointer"
                  />
                  {uploadedFile && (
                    <p className="text-sm text-success mt-2" data-testid="text-uploaded-file">
                      ✓ {uploadedFile.fileName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="expenseDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Expense Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-expense-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount ($)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="0.00" {...field} data-testid="input-amount" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-category">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {taxExpenseCategories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {categoryLabels[cat]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="gstIncluded"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="h-4 w-4"
                            data-testid="checkbox-gst-included"
                          />
                        </FormControl>
                        <FormLabel className="font-normal">GST Included</FormLabel>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="withholdingRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tax Withholding (%)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="20.00" {...field} data-testid="input-withholding-rate" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notes (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Add any additional notes..." {...field} data-testid="textarea-notes" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsUploadDialogOpen(false)} data-testid="button-cancel">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createReceiptMutation.isPending || !uploadedFile} data-testid="button-submit">
                    {createReceiptMutation.isPending ? "Saving..." : "Save Receipt"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="stat-total-expenses">
              ${totalExpenses.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">{receipts.length} receipts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">GST Claimable</CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="stat-gst-claimable">
              ${totalGst.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">From GST-inclusive expenses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated Tax (20%)</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="stat-estimated-tax">
              ${estimatedTaxWithheld.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">Put aside for tax time</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Receipts</CardTitle>
          <CardDescription>Your business expense receipts for tax time</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-center text-muted-foreground py-8">Loading receipts...</p>
          ) : receipts.length === 0 ? (
            <div className="text-center py-12" data-testid="empty-state">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No receipts uploaded yet</p>
              <p className="text-sm text-muted-foreground mt-1">Upload your first receipt to start tracking expenses</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>GST</TableHead>
                    <TableHead>Tax Withhold</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {receipts.map((receipt) => {
                    const taxAmount = (parseFloat(receipt.amount) * parseFloat(receipt.withholdingRate || "20")) / 100;
                    const gstAmount = receipt.gstIncluded ? parseFloat(receipt.amount) * 0.1 : 0;
                    
                    return (
                      <TableRow key={receipt.id} data-testid={`row-receipt-${receipt.id}`}>
                        <TableCell className="font-medium">
                          {format(new Date(receipt.expenseDate), "dd MMM yyyy")}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" data-testid={`badge-category-${receipt.id}`}>
                            {categoryLabels[receipt.category] || receipt.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold" data-testid={`text-amount-${receipt.id}`}>
                          ${parseFloat(receipt.amount).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {receipt.gstIncluded ? (
                            <span className="text-sm text-success">${gstAmount.toFixed(2)}</span>
                          ) : (
                            <span className="text-sm text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">${taxAmount.toFixed(2)}</span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                          {receipt.notes || "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteReceiptMutation.mutate(receipt.id)}
                            data-testid={`button-delete-${receipt.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
