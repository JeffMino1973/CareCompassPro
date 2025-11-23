import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { FeedbackComplaint } from "@shared/schema";

export default function FeedbackComplaints() {
  const { data: feedback, isLoading } = useQuery<FeedbackComplaint[]>({
    queryKey: ['/api/feedback-complaints'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading feedback and complaints...</p>
        </div>
      </div>
    );
  }

  const getTypeVariant = (type: string) => {
    switch (type.toLowerCase()) {
      case 'complaint': return 'destructive';
      case 'compliment': return 'default';
      case 'feedback': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open': return 'default';
      case 'investigating': return 'default';
      case 'resolved': return 'secondary';
      case 'closed': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Feedback & Complaints</h1>
          <p className="text-muted-foreground mt-1">
            Track participant feedback, compliments, and complaints
          </p>
        </div>
        <Button data-testid="button-create-feedback">
          <span className="material-icons text-lg mr-2">add</span>
          New Entry
        </Button>
      </div>

      {!feedback || feedback.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">feedback</span>
            <h3 className="text-lg font-medium mb-2">No feedback or complaints</h3>
            <p className="text-muted-foreground mb-4">
              Record participant feedback to improve service quality
            </p>
            <Button data-testid="button-create-first-entry">
              <span className="material-icons text-lg mr-2">add</span>
              Create Entry
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {feedback.map((entry) => (
            <Card key={entry.id} className="hover-elevate" data-testid={`card-feedback-${entry.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-foreground">
                        {entry.type}
                      </CardTitle>
                      <Badge variant={getTypeVariant(entry.type)} data-testid="badge-type">
                        {entry.type}
                      </Badge>
                      <Badge variant={getStatusVariant(entry.status || 'received')} data-testid="badge-status">
                        {entry.status}
                      </Badge>
                    </div>
                    <CardDescription>
                      Received: {entry.submissionDate ? new Date(entry.submissionDate).toLocaleDateString() : 'N/A'} • Client ID: {entry.clientId}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-${entry.id}`}>
                      <span className="material-icons text-lg">visibility</span>
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-edit-${entry.id}`}>
                      <span className="material-icons text-lg">edit</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{entry.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Submitted By</p>
                    <p className="font-medium">{entry.submittedBy}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Assigned To</p>
                    <p className="font-medium">{entry.assignedTo || 'Unassigned'}</p>
                  </div>
                  {entry.resolutionDate && (
                    <div>
                      <p className="text-muted-foreground">Resolved</p>
                      <p className="font-medium">{new Date(entry.resolutionDate).toLocaleDateString()}</p>
                    </div>
                  )}
                  {entry.urgency === 'high' || entry.urgency === 'urgent' && (
                    <div>
                      <p className="text-muted-foreground">Urgency</p>
                      <p className="font-medium text-destructive">{entry.urgency}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
