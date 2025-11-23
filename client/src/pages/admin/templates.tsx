import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { EmailTemplate } from "@shared/schema";
import { format } from "date-fns";

export default function Templates() {
  const { data: templates, isLoading } = useQuery<EmailTemplate[]>({
    queryKey: ["/api/email-templates"],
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
          <h1 className="text-3xl font-medium text-foreground">Email Templates</h1>
          <p className="text-muted-foreground mt-1">
            Manage email templates for common communications
          </p>
        </div>
        <Button data-testid="button-new-template">
          <span className="material-icons text-lg mr-2">add</span>
          New Template
        </Button>
      </div>

      <div className="grid gap-4">
        {!templates || templates.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                email
              </span>
              <p className="text-muted-foreground mb-4">No email templates yet</p>
              <Button data-testid="button-create-first">
                Create First Template
              </Button>
            </CardContent>
          </Card>
        ) : (
          templates.map((template) => (
            <Card key={template.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">{template.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Subject: {template.subject}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" data-testid={`button-edit-${template.id}`}>
                    <span className="material-icons text-lg mr-2">edit</span>
                    Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {template.body.substring(0, 150)}...
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
