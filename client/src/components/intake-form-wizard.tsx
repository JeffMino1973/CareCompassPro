import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertIntakeFormSchema, type InsertIntakeForm } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Progress } from "@/components/ui/progress";

const steps = [
  { id: 1, title: "Rapport & Interests", icon: "favorite" },
  { id: 2, title: "Goals", icon: "flag" },
  { id: 3, title: "Support & Accessibility", icon: "accessibility" },
  { id: 4, title: "Daily Routine", icon: "schedule" },
  { id: 5, title: "Social & Community", icon: "groups" },
  { id: 6, title: "Working Together", icon: "handshake" },
  { id: 7, title: "Scheduling & Final Notes", icon: "event_note" },
];

interface IntakeFormWizardProps {
  clientId: string;
  onComplete?: () => void;
}

export function IntakeFormWizard({ clientId, onComplete }: IntakeFormWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const form = useForm<InsertIntakeForm>({
    resolver: zodResolver(insertIntakeFormSchema),
    defaultValues: {
      clientId,
      aboutYourself: "",
      thingsToDoMore: "",
      greatSupportDay: "",
      currentGoals: "",
      sixMonthGoals: "",
      physicalConsiderations: "",
      communicationPreferences: "",
      triggersOrChallenges: "",
      typicalDay: "",
      supportNeeds: "",
      enjoyedActivities: "",
      placesToVisit: "",
      preferredCommStyle: "",
      supportStyle: "",
      boundaries: "",
      handleMisunderstandings: "",
      preferredSchedule: "",
      preferredStartDate: null,
      additionalNotes: "",
      feelingsAboutWorking: "",
    },
  });

  const createIntakeMutation = useMutation({
    mutationFn: async (data: InsertIntakeForm) => {
      return await apiRequest("POST", "/api/intake-forms", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/intake-forms"] });
      queryClient.invalidateQueries({ queryKey: [`/api/clients/${clientId}`] });
      toast({
        title: "Success!",
        description: "Intake form completed successfully",
      });
      if (onComplete) {
        onComplete();
      } else {
        setLocation(`/clients/${clientId}`);
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    createIntakeMutation.mutate(data);
  });

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="material-icons text-3xl text-primary">
                {steps[currentStep - 1].icon}
              </span>
              <div>
                <CardTitle>
                  Step {currentStep} of {steps.length}
                </CardTitle>
                <CardDescription className="text-base">
                  {steps[currentStep - 1].title}
                </CardDescription>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-medium">{Math.round(progress)}%</p>
              <p className="text-xs text-muted-foreground">Complete</p>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>
      </Card>

      {/* Form Content */}
      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={onSubmit} className="space-y-6">
              {/* Step 1: Rapport & Interests */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="aboutYourself"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tell me a bit about yourself — what do you enjoy doing?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                            data-testid="input-about-yourself"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="thingsToDoMore"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What are some things you'd love to do more often?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 2: Goals */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="greatSupportDay"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What does a great support day look like for you?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="currentGoals"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Are there any goals you're working on? (social, independence, mobility, confidence, etc.)</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="sixMonthGoals"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>In 6 months, what would you like to be doing that you're not doing now?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 3: Support & Accessibility */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="physicalConsiderations"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Any physical considerations I should be aware of?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="communicationPreferences"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Any communication preferences? (e.g., extra time, slower pace)</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="triggersOrChallenges"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Are there any triggers or things that make the day harder?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 4: Daily Routine */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="typicalDay"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What does a typical day look like for you?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="supportNeeds"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What type of support would be most helpful? (transport, planning, social connection, etc.)</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 5: Social & Community */}
              {currentStep === 5 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="enjoyedActivities"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What outings or activities do you enjoy?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="placesToVisit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Any places you'd like to visit or try?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 6: Working Together */}
              {currentStep === 6 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="preferredCommStyle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred communication style (text, call, messenger):</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="supportStyle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Do you prefer support to feel friendly, structured, or a mix?</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="boundaries"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Any boundaries that are important for us to respect?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="handleMisunderstandings"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How do you prefer to handle misunderstandings?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 7: Scheduling & Final Notes */}
              {currentStep === 7 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="preferredSchedule"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred weekly schedule for support hours:</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={3}
                            placeholder="e.g., Monday & Wednesday 10am-2pm"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="preferredStartDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred start date:</FormLabel>
                        <FormControl>
                          <Input 
                            type="date"
                            value={field.value ? new Date(field.value).toISOString().split('T')[0] : ""}
                            onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : null)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="additionalNotes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Anything else you'd like me to know?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="feelingsAboutWorking"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How are you feeling about us working together?</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            value={field.value || ""}
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between gap-4 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  data-testid="button-previous-step"
                >
                  <span className="material-icons text-lg mr-2">arrow_back</span>
                  Previous
                </Button>

                <div className="flex items-center gap-2">
                  {steps.map((step) => (
                    <div
                      key={step.id}
                      className={`w-2 h-2 rounded-full ${
                        step.id === currentStep
                          ? "bg-primary w-6"
                          : step.id < currentStep
                          ? "bg-primary/50"
                          : "bg-border"
                      }`}
                    />
                  ))}
                </div>

                {currentStep < steps.length ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    data-testid="button-next-step"
                  >
                    Next
                    <span className="material-icons text-lg ml-2">arrow_forward</span>
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={createIntakeMutation.isPending}
                    data-testid="button-submit-intake"
                  >
                    {createIntakeMutation.isPending ? "Submitting..." : "Complete Intake Form"}
                    <span className="material-icons text-lg ml-2">check_circle</span>
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
