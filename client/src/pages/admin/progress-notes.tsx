import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ProgressNote } from "@shared/schema";

export default function ProgressNotes() {
  const { data: notes, isLoading } = useQuery<ProgressNote[]>({
    queryKey: ['/api/progress-notes'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading progress notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Progress Notes</h1>
          <p className="text-muted-foreground mt-1">
            Document service delivery and participant progress
          </p>
        </div>
        <Button data-testid="button-create-progress-note">
          <span className="material-icons text-lg mr-2">add</span>
          New Note
        </Button>
      </div>

      {!notes || notes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">assignment</span>
            <h3 className="text-lg font-medium mb-2">No progress notes</h3>
            <p className="text-muted-foreground mb-4">
              Create your first progress note to document service delivery
            </p>
            <Button data-testid="button-create-first-note">
              <span className="material-icons text-lg mr-2">add</span>
              Create Note
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {notes.map((note) => (
            <Card key={note.id} className="hover-elevate" data-testid={`card-note-${note.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-foreground">
                      {note.ndisCategory || 'Progress Note'}
                    </CardTitle>
                    <CardDescription>
                      {new Date(note.serviceDate).toLocaleDateString()} • Client ID: {note.clientId}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-${note.id}`}>
                      <span className="material-icons text-lg">visibility</span>
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-edit-${note.id}`}>
                      <span className="material-icons text-lg">edit</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{note.activitiesCompleted}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium">{note.location || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Hours</p>
                    <p className="font-medium">{note.totalHours ? `${note.totalHours} hrs` : 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Support Worker</p>
                    <p className="font-medium">{note.supportWorker}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Participant Mood</p>
                    <p className="font-medium">{note.participantMood || 'Not recorded'}</p>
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
