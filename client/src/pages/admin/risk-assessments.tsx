import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { RiskAssessment } from "@shared/schema";

export default function RiskAssessments() {
  const { data: assessments, isLoading } = useQuery<RiskAssessment[]>({
    queryKey: ['/api/risk-assessments'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading risk assessments...</p>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Risk Assessments</h1>
          <p className="text-muted-foreground mt-1">
            Identify and manage participant risks
          </p>
        </div>
        <Button data-testid="button-create-risk-assessment">
          <span className="material-icons text-lg mr-2">add</span>
          New Assessment
        </Button>
      </div>

      {!assessments || assessments.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">security</span>
            <h3 className="text-lg font-medium mb-2">No risk assessments</h3>
            <p className="text-muted-foreground mb-4">
              Create your first risk assessment to ensure participant safety
            </p>
            <Button data-testid="button-create-first-assessment">
              <span className="material-icons text-lg mr-2">add</span>
              Create Assessment
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {assessments.map((assessment) => (
            <Card key={assessment.id} className="hover-elevate" data-testid={`card-assessment-${assessment.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-foreground">
                        {assessment.riskCategory || 'Risk Assessment'}
                      </CardTitle>
                      <Badge variant={getSeverityColor(assessment.riskLevel || 'low')} data-testid="badge-severity">
                        {assessment.riskLevel}
                      </Badge>
                    </div>
                    <CardDescription>
                      Assessed: {new Date(assessment.assessmentDate).toLocaleDateString()} • Client ID: {assessment.clientId}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-${assessment.id}`}>
                      <span className="material-icons text-lg">visibility</span>
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-edit-${assessment.id}`}>
                      <span className="material-icons text-lg">edit</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{assessment.controlMeasures}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Likelihood</p>
                    <p className="font-medium">{assessment.likelihoodRating || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Consequence</p>
                    <p className="font-medium">{assessment.consequenceRating || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Responsible Person</p>
                    <p className="font-medium">{assessment.responsiblePerson || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Review Date</p>
                    <p className="font-medium">{assessment.reviewDate ? new Date(assessment.reviewDate).toLocaleDateString() : 'Not set'}</p>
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
