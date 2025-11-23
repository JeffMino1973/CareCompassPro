import { IntakeFormWizard } from "@/components/intake-form-wizard";

export default function NewClient() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-medium text-foreground">New Client Intake</h1>
        <p className="text-muted-foreground mt-1">
          Complete this form to onboard a new client
        </p>
      </div>
      <IntakeFormWizard />
    </div>
  );
}
