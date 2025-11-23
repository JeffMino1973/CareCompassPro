import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface ComplianceModule {
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}

const complianceModules: ComplianceModule[] = [
  {
    title: "Service Agreements",
    description: "Manage NDIS service agreements with participants including funding details, responsibilities, and review schedules",
    icon: "description",
    route: "/service-agreements",
    color: "text-blue-600",
  },
  {
    title: "Incident Reports",
    description: "Report and track incidents including reportable incidents requiring NDIS Commission notification",
    icon: "report_problem",
    route: "/incident-reports",
    color: "text-red-600",
  },
  {
    title: "Risk Assessments",
    description: "Identify and manage participant risks with control measures and review schedules",
    icon: "security",
    route: "/risk-assessments",
    color: "text-orange-600",
  },
  {
    title: "Progress Notes",
    description: "Document service delivery records, activities completed, and participant progress",
    icon: "assignment",
    route: "/progress-notes",
    color: "text-green-600",
  },
  {
    title: "Consent Forms",
    description: "Manage participant consent for various activities including photos, transport, and information sharing",
    icon: "how_to_reg",
    route: "/consent-forms",
    color: "text-purple-600",
  },
  {
    title: "Feedback & Complaints",
    description: "Track participant feedback, compliments, and complaints with investigation and resolution",
    icon: "feedback",
    route: "/feedback-complaints",
    color: "text-pink-600",
  },
];

export default function NDISCompliance() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-foreground">NDIS Compliance</h1>
        <p className="text-muted-foreground mt-1">
          Comprehensive compliance management for NSW disability support services
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {complianceModules.map((module) => (
          <Card key={module.route} className="hover-elevate">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className={`material-icons text-4xl ${module.color}`}>
                    {module.icon}
                  </span>
                  <CardTitle className="text-foreground">{module.title}</CardTitle>
                </div>
              </div>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full" data-testid={`button-view-${module.route.slice(1)}`}>
                <Link href={module.route}>
                  <span className="material-icons text-lg mr-2">arrow_forward</span>
                  View {module.title}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="material-icons text-primary">info</span>
            NDIS Quality and Safeguards Commission Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            This platform helps ensure compliance with NDIS Practice Standards and regulatory requirements:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><strong>Service Agreements:</strong> Required under Core Module - includes participant rights, service details, and complaint procedures</li>
            <li><strong>Incident Management:</strong> Reportable incidents must be notified to the NDIS Commission within 24 hours</li>
            <li><strong>Risk Management:</strong> Ongoing assessment and mitigation of risks to participant safety and well-being</li>
            <li><strong>Progress Records:</strong> Detailed service delivery documentation for quality assurance and audits</li>
            <li><strong>Consent Management:</strong> Documented consent for activities, photos, information sharing, and transport</li>
            <li><strong>Feedback & Complaints:</strong> Accessible system for participants to provide feedback and raise concerns</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
