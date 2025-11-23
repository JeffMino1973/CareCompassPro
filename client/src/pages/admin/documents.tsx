import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { Document } from "@shared/schema";
import { format } from "date-fns";

export default function Documents() {
  const { data: documents, isLoading } = useQuery<Document[]>({
    queryKey: ["/api/documents"],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "assessment":
        return "assessment";
      case "plan":
        return "description";
      case "report":
        return "article";
      case "consent":
        return "fact_check";
      default:
        return "insert_drive_file";
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Documents</h1>
          <p className="text-muted-foreground mt-1">
            Manage client documents, assessments, and reports
          </p>
        </div>
        <Button data-testid="button-upload">
          <span className="material-icons text-lg mr-2">upload_file</span>
          Upload Document
        </Button>
      </div>

      <div className="grid gap-4">
        {!documents || documents.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <span className="material-icons text-6xl text-muted-foreground mb-4 block">
                folder_open
              </span>
              <p className="text-muted-foreground mb-4">No documents uploaded yet</p>
              <Button data-testid="button-upload-first">
                <span className="material-icons text-lg mr-2">upload_file</span>
                Upload First Document
              </Button>
            </CardContent>
          </Card>
        ) : (
          documents.map((doc) => (
            <Card key={doc.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <span className="material-icons text-4xl text-primary">
                      {getDocumentIcon(doc.documentType)}
                    </span>
                    <div>
                      <CardTitle className="text-foreground">{doc.fileName}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Uploaded {format(new Date(doc.uploadedAt), "PPP")}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" data-testid={`button-download-${doc.id}`}>
                    <span className="material-icons text-lg mr-2">download</span>
                    Download
                  </Button>
                </div>
              </CardHeader>
              {doc.description && (
                <CardContent>
                  <p className="text-sm text-muted-foreground">{doc.description}</p>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
