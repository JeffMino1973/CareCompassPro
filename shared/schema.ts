import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  decimal,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table - Required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table - Required for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role", { length: 20 }).notNull().default("client"), // 'admin' or 'client'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Client information table
export const clients = pgTable("clients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  dateOfBirth: timestamp("date_of_birth"),
  phone: varchar("phone", { length: 50 }),
  address: text("address"),
  emergencyContactName: varchar("emergency_contact_name", { length: 255 }),
  emergencyContactPhone: varchar("emergency_contact_phone", { length: 50 }),
  emergencyContactRelation: varchar("emergency_contact_relation", { length: 100 }),
  ndisNumber: varchar("ndis_number", { length: 50 }),
  ndisManagementType: varchar("ndis_management_type", { length: 50 }), // 'Agency Managed', 'Plan Managed', 'Self Managed'
  status: varchar("status", { length: 20 }).default("active"), // 'active', 'inactive'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const clientsRelations = relations(clients, ({ one, many }) => ({
  user: one(users, {
    fields: [clients.userId],
    references: [users.id],
  }),
  intakeForms: many(intakeForms),
  invoices: many(invoices),
  ndisPlans: many(ndisPlans),
  documents: many(documents),
  appointments: many(appointments),
  serviceAgreements: many(serviceAgreements),
  incidentReports: many(incidentReports),
  riskAssessments: many(riskAssessments),
  progressNotes: many(progressNotes),
  consentForms: many(consentForms),
  feedbackComplaints: many(feedbackComplaints),
  taxReceipts: many(taxReceipts),
}));

export const insertClientSchema = createInsertSchema(clients).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertClient = z.infer<typeof insertClientSchema>;
export type Client = typeof clients.$inferSelect;

// Intake forms - Based on the provided HTML form
export const intakeForms = pgTable("intake_forms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  
  // Rapport & Interests
  aboutYourself: text("about_yourself"),
  thingsToDoMore: text("things_to_do_more"),
  
  // Goals
  greatSupportDay: text("great_support_day"),
  currentGoals: text("current_goals"),
  sixMonthGoals: text("six_month_goals"),
  
  // Support & Accessibility
  physicalConsiderations: text("physical_considerations"),
  communicationPreferences: text("communication_preferences"),
  triggersOrChallenges: text("triggers_or_challenges"),
  
  // Daily Routine & Support Needs
  typicalDay: text("typical_day"),
  supportNeeds: text("support_needs"),
  
  // Social & Community
  enjoyedActivities: text("enjoyed_activities"),
  placesToVisit: text("places_to_visit"),
  
  // Working Together
  preferredCommStyle: varchar("preferred_comm_style", { length: 100 }),
  supportStyle: varchar("support_style", { length: 100 }),
  boundaries: text("boundaries"),
  handleMisunderstandings: text("handle_misunderstandings"),
  
  // Scheduling
  preferredSchedule: text("preferred_schedule"),
  preferredStartDate: timestamp("preferred_start_date"),
  
  // Final Notes
  additionalNotes: text("additional_notes"),
  feelingsAboutWorking: text("feelings_about_working"),
  
  completedAt: timestamp("completed_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const intakeFormsRelations = relations(intakeForms, ({ one }) => ({
  client: one(clients, {
    fields: [intakeForms.clientId],
    references: [clients.id],
  }),
}));

export const insertIntakeFormSchema = createInsertSchema(intakeForms).omit({
  id: true,
  completedAt: true,
  createdAt: true,
});

export type InsertIntakeForm = z.infer<typeof insertIntakeFormSchema>;
export type IntakeForm = typeof intakeForms.$inferSelect;

// NDIS Plans
export const ndisPlans = pgTable("ndis_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  planNumber: varchar("plan_number", { length: 100 }),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  totalBudget: decimal("total_budget", { precision: 10, scale: 2 }),
  coreSupportsBudget: decimal("core_supports_budget", { precision: 10, scale: 2 }),
  capitalSupportsBudget: decimal("capital_supports_budget", { precision: 10, scale: 2 }),
  capacityBuildingBudget: decimal("capacity_building_budget", { precision: 10, scale: 2 }),
  planManager: varchar("plan_manager", { length: 255 }),
  planManagerContact: varchar("plan_manager_contact", { length: 255 }),
  notes: text("notes"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const ndisPlansRelations = relations(ndisPlans, ({ one }) => ({
  client: one(clients, {
    fields: [ndisPlans.clientId],
    references: [clients.id],
  }),
}));

export const insertNdisPlanSchema = createInsertSchema(ndisPlans).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertNdisPlan = z.infer<typeof insertNdisPlanSchema>;
export type NdisPlan = typeof ndisPlans.$inferSelect;

// Invoices
export const invoices = pgTable("invoices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  invoiceNumber: varchar("invoice_number", { length: 50 }).notNull().unique(),
  issueDate: timestamp("issue_date").notNull(),
  dueDate: timestamp("due_date"),
  status: varchar("status", { length: 20 }).default("pending"), // 'pending', 'paid', 'overdue'
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  gstAmount: decimal("gst_amount", { precision: 10, scale: 2 }),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const invoicesRelations = relations(invoices, ({ one, many }) => ({
  client: one(clients, {
    fields: [invoices.clientId],
    references: [clients.id],
  }),
  lineItems: many(invoiceLineItems),
  taxReceipts: many(taxReceipts),
}));

export const insertInvoiceSchema = createInsertSchema(invoices).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertInvoice = z.infer<typeof insertInvoiceSchema>;
export type Invoice = typeof invoices.$inferSelect;

// Invoice Line Items
export const invoiceLineItems = pgTable("invoice_line_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  invoiceId: varchar("invoice_id").notNull().references(() => invoices.id, { onDelete: 'cascade' }),
  description: text("description").notNull(),
  ndisCategory: varchar("ndis_category", { length: 255 }),
  serviceDate: timestamp("service_date"),
  hours: decimal("hours", { precision: 5, scale: 2 }),
  rate: decimal("rate", { precision: 10, scale: 2 }).notNull(),
  quantity: decimal("quantity", { precision: 10, scale: 2 }).default("1"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
});

export const invoiceLineItemsRelations = relations(invoiceLineItems, ({ one }) => ({
  invoice: one(invoices, {
    fields: [invoiceLineItems.invoiceId],
    references: [invoices.id],
  }),
}));

export const insertInvoiceLineItemSchema = createInsertSchema(invoiceLineItems).omit({
  id: true,
});

export type InsertInvoiceLineItem = z.infer<typeof insertInvoiceLineItemSchema>;
export type InvoiceLineItem = typeof invoiceLineItems.$inferSelect;

// Documents
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").references(() => clients.id),
  uploadedByUserId: varchar("uploaded_by_user_id").references(() => users.id),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  fileType: varchar("file_type", { length: 100 }),
  fileSize: integer("file_size"),
  objectPath: text("object_path").notNull(),
  category: varchar("category", { length: 100 }), // 'ndis_plan', 'assessment', 'consent', 'other'
  documentScope: varchar("document_scope", { length: 20 }), // 'general', 'tax_receipt', 'compliance'
  description: text("description"),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
}, (table) => ({
  documentScopeIdx: index("documents_scope_uploaded_idx").on(table.documentScope, table.uploadedAt),
}));

export const documentsRelations = relations(documents, ({ one }) => ({
  client: one(clients, {
    fields: [documents.clientId],
    references: [clients.id],
  }),
  uploadedBy: one(users, {
    fields: [documents.uploadedByUserId],
    references: [users.id],
  }),
  taxReceipt: one(taxReceipts, {
    fields: [documents.id],
    references: [taxReceipts.documentId],
  }),
}));

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  uploadedAt: true,
});

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

// Appointments
export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  location: text("location"),
  status: varchar("status", { length: 20 }).default("scheduled"), // 'scheduled', 'completed', 'cancelled'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const appointmentsRelations = relations(appointments, ({ one }) => ({
  client: one(clients, {
    fields: [appointments.clientId],
    references: [clients.id],
  }),
}));

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;

// Email Templates
export const emailTemplates = pgTable("email_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 500 }).notNull(),
  body: text("body").notNull(),
  category: varchar("category", { length: 100 }), // 'welcome', 'invoice', 'appointment_reminder', 'general'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertEmailTemplateSchema = createInsertSchema(emailTemplates).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertEmailTemplate = z.infer<typeof insertEmailTemplateSchema>;
export type EmailTemplate = typeof emailTemplates.$inferSelect;

// Service Agreements - NDIS Compliance
export const serviceAgreements = pgTable("service_agreements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  agreementNumber: varchar("agreement_number", { length: 50 }).unique(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  reviewDate: timestamp("review_date"),
  
  // Service Details
  serviceDescription: text("service_description").notNull(),
  servicesProvided: jsonb("services_provided").notNull(), // Array of service objects with descriptions and NDIS line items
  supportHours: varchar("support_hours", { length: 100 }),
  
  // Financial Details - NDIS Required
  fundingSource: varchar("funding_source", { length: 100 }), // NDIS Plan, Private, Mixed
  coreFundingAllocated: decimal("core_funding_allocated", { precision: 10, scale: 2 }),
  capacityBuildingAllocated: decimal("capacity_building_allocated", { precision: 10, scale: 2 }),
  capitalFundingAllocated: decimal("capital_funding_allocated", { precision: 10, scale: 2 }),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }),
  cancellationFee: decimal("cancellation_fee", { precision: 10, scale: 2 }),
  
  // Policies and Procedures
  cancellationPolicy: text("cancellation_policy"),
  complaintsProcedure: text("complaints_procedure"),
  privacyPolicy: text("privacy_policy"),
  safetyProcedures: text("safety_procedures"),
  
  // Responsibilities - NDIS Required
  participantResponsibilities: text("participant_responsibilities"),
  providerResponsibilities: text("provider_responsibilities"),
  
  // Review and Termination - NDIS Required
  reviewFrequency: varchar("review_frequency", { length: 50 }), // 'monthly', 'quarterly', 'annually'
  terminationNotice: varchar("termination_notice", { length: 100 }), // e.g., "14 days"
  terminationConditions: text("termination_conditions"),
  
  // Worker Details
  workerName: varchar("worker_name", { length: 255 }),
  workerQualifications: text("worker_qualifications"),
  workerNDISCheck: boolean("worker_ndis_check").default(false),
  workerNDISCheckExpiry: timestamp("worker_ndis_check_expiry"),
  
  // Signatures
  clientSignature: boolean("client_signature").default(false),
  clientSignedDate: timestamp("client_signed_date"),
  guardianSignature: boolean("guardian_signature").default(false),
  guardianSignedDate: timestamp("guardian_signed_date"),
  providerSignature: boolean("provider_signature").default(false),
  providerSignedDate: timestamp("provider_signed_date"),
  
  status: varchar("status", { length: 20 }).default("draft"), // 'draft', 'active', 'expired', 'terminated'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const serviceAgreementsRelations = relations(serviceAgreements, ({ one }) => ({
  client: one(clients, {
    fields: [serviceAgreements.clientId],
    references: [clients.id],
  }),
}));

export const insertServiceAgreementSchema = createInsertSchema(serviceAgreements).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertServiceAgreement = z.infer<typeof insertServiceAgreementSchema>;
export type ServiceAgreement = typeof serviceAgreements.$inferSelect;

// Incident Reports - NDIS Compliance
export const incidentReports = pgTable("incident_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").references(() => clients.id),
  reportNumber: varchar("report_number", { length: 50 }).unique(),
  
  // Incident Details
  incidentDate: timestamp("incident_date").notNull(),
  incidentTime: varchar("incident_time", { length: 20 }),
  location: text("location").notNull(),
  incidentType: varchar("incident_type", { length: 100 }).notNull(), // 'injury', 'illness', 'property_damage', 'near_miss', 'other'
  severity: varchar("severity", { length: 20 }).notNull(), // 'minor', 'moderate', 'major', 'critical'
  
  // NDIS Reportable Incident Classification - MANDATORY
  isReportableIncident: boolean("is_reportable_incident").notNull().default(false),
  reportableCategory: varchar("reportable_category", { length: 100 }), // 'death', 'serious_injury', 'abuse_neglect', 'unlawful_sexual_contact', 'unauthorised_restrictive_practice', 'missing_person'
  
  description: text("description").notNull(),
  witnessName: varchar("witness_name", { length: 255 }),
  witnessContact: varchar("witness_contact", { length: 255 }),
  
  // Immediate Response
  immediateAction: text("immediate_action"),
  injuriesDetails: text("injuries_details"),
  medicalAttention: boolean("medical_attention").default(false),
  medicalProvider: varchar("medical_provider", { length: 255 }),
  policeCalled: boolean("police_called").default(false),
  policeReferenceNumber: varchar("police_reference_number", { length: 100 }),
  
  // Notifications
  familyNotified: boolean("family_notified").default(false),
  familyNotifiedDate: timestamp("family_notified_date"),
  familyNotifiedBy: varchar("family_notified_by", { length: 255 }),
  
  // NDIS Commission Notification - MANDATORY for reportable incidents
  ndisCommissionNotified: boolean("ndis_commission_notified").default(false),
  ndisCommissionNotifiedDate: timestamp("ndis_commission_notified_date"),
  ndisCommissionReference: varchar("ndis_commission_reference", { length: 100 }),
  ndisCommissionLodgementTimestamp: timestamp("ndis_commission_lodgement_timestamp"),
  
  // Investigation
  preventativeMeasures: text("preventative_measures"),
  rootCauseAnalysis: text("root_cause_analysis"),
  correctiveActions: jsonb("corrective_actions"), // Array of actions taken
  followUpRequired: boolean("follow_up_required").default(false),
  followUpNotes: text("follow_up_notes"),
  
  // Responsibility
  reportedBy: varchar("reported_by", { length: 255 }).notNull(),
  reportedByPosition: varchar("reported_by_position", { length: 100 }),
  responsibleOfficer: varchar("responsible_officer", { length: 255 }), // Officer managing investigation
  
  status: varchar("status", { length: 20 }).default("open"), // 'open', 'investigating', 'resolved', 'closed'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const incidentReportsRelations = relations(incidentReports, ({ one }) => ({
  client: one(clients, {
    fields: [incidentReports.clientId],
    references: [clients.id],
  }),
}));

export const insertIncidentReportSchema = createInsertSchema(incidentReports).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertIncidentReport = z.infer<typeof insertIncidentReportSchema>;
export type IncidentReport = typeof incidentReports.$inferSelect;

// Risk Assessments - NDIS Compliance
export const riskAssessments = pgTable("risk_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  assessmentNumber: varchar("assessment_number", { length: 50 }).unique(),
  assessmentDate: timestamp("assessment_date").notNull(),
  assessmentType: varchar("assessment_type", { length: 100 }), // 'initial', 'review', 'incident_based'
  
  // Risk Identification - Properly structured
  identifiedRisks: jsonb("identified_risks").notNull(), // Array of risk objects: [{description, category, likelihood, consequence, level}]
  riskCategory: varchar("risk_category", { length: 100 }), // 'physical', 'behavioral', 'environmental', 'medical', 'other'
  likelihoodRating: varchar("likelihood_rating", { length: 20 }), // 'rare', 'unlikely', 'possible', 'likely', 'almost_certain'
  consequenceRating: varchar("consequence_rating", { length: 20 }), // 'insignificant', 'minor', 'moderate', 'major', 'severe'
  riskLevel: varchar("risk_level", { length: 20 }), // 'low', 'medium', 'high', 'extreme'
  
  // Risk Controls
  controlMeasures: text("control_measures").notNull(),
  residualRiskLevel: varchar("residual_risk_level", { length: 20 }), // Risk level after controls applied
  responsiblePerson: varchar("responsible_person", { length: 255 }),
  
  // Review
  reviewDate: timestamp("review_date"),
  lastReviewedDate: timestamp("last_reviewed_date"),
  reviewedBy: varchar("reviewed_by", { length: 255 }),
  
  status: varchar("status", { length: 20 }).default("active"), // 'active', 'under_review', 'archived'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const riskAssessmentsRelations = relations(riskAssessments, ({ one }) => ({
  client: one(clients, {
    fields: [riskAssessments.clientId],
    references: [clients.id],
  }),
}));

export const insertRiskAssessmentSchema = createInsertSchema(riskAssessments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertRiskAssessment = z.infer<typeof insertRiskAssessmentSchema>;
export type RiskAssessment = typeof riskAssessments.$inferSelect;

// Progress Notes / Service Delivery Records - NDIS Compliance
export const progressNotes = pgTable("progress_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  serviceDate: timestamp("service_date").notNull(),
  startTime: varchar("start_time", { length: 20 }).notNull(),
  endTime: varchar("end_time", { length: 20 }).notNull(),
  totalHours: decimal("total_hours", { precision: 5, scale: 2 }),
  supportWorker: varchar("support_worker", { length: 255 }).notNull(),
  ndisCategory: varchar("ndis_category", { length: 255 }), // e.g., "Assistance with Social, Economic and Community Participation"
  activitiesCompleted: text("activities_completed").notNull(),
  goalsAddressed: text("goals_addressed"),
  participantMood: varchar("participant_mood", { length: 100 }), // 'excellent', 'good', 'neutral', 'poor', 'distressed'
  achievements: text("achievements"),
  challenges: text("challenges"),
  followUpRequired: boolean("follow_up_required").default(false),
  followUpNotes: text("follow_up_notes"),
  location: varchar("location", { length: 255 }),
  transportUsed: varchar("transport_used", { length: 100 }),
  supportRatio: varchar("support_ratio", { length: 50 }), // '1:1', '1:2', etc.
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const progressNotesRelations = relations(progressNotes, ({ one }) => ({
  client: one(clients, {
    fields: [progressNotes.clientId],
    references: [clients.id],
  }),
}));

export const insertProgressNoteSchema = createInsertSchema(progressNotes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertProgressNote = z.infer<typeof insertProgressNoteSchema>;
export type ProgressNote = typeof progressNotes.$inferSelect;

// Consent Forms - NDIS Compliance
export const consentForms = pgTable("consent_forms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  consentType: varchar("consent_type", { length: 100 }).notNull(), // 'photo_video', 'transport', 'medical', 'information_sharing', 'general'
  description: text("description").notNull(),
  consentGiven: boolean("consent_given").notNull(),
  consentDate: timestamp("consent_date"),
  expiryDate: timestamp("expiry_date"),
  guardianName: varchar("guardian_name", { length: 255 }),
  guardianRelationship: varchar("guardian_relationship", { length: 100 }),
  conditions: text("conditions"), // Any specific conditions or limitations
  withdrawnDate: timestamp("withdrawn_date"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const consentFormsRelations = relations(consentForms, ({ one }) => ({
  client: one(clients, {
    fields: [consentForms.clientId],
    references: [clients.id],
  }),
}));

export const insertConsentFormSchema = createInsertSchema(consentForms).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertConsentForm = z.infer<typeof insertConsentFormSchema>;
export type ConsentForm = typeof consentForms.$inferSelect;

// Feedback and Complaints - NDIS Compliance
export const feedbackComplaints = pgTable("feedback_complaints", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").references(() => clients.id),
  referenceNumber: varchar("reference_number", { length: 50 }).unique(),
  submissionDate: timestamp("submission_date").defaultNow(),
  type: varchar("type", { length: 20 }).notNull(), // 'feedback', 'complaint', 'compliment'
  category: varchar("category", { length: 100 }), // 'service_quality', 'staff_conduct', 'safety', 'communication', 'other'
  urgency: varchar("urgency", { length: 20 }).default("normal"), // 'low', 'normal', 'high', 'urgent'
  submittedBy: varchar("submitted_by", { length: 255 }).notNull(),
  submitterContact: varchar("submitter_contact", { length: 255 }),
  relationship: varchar("relationship", { length: 100 }), // 'participant', 'family', 'guardian', 'other'
  subject: varchar("subject", { length: 500 }).notNull(),
  description: text("description").notNull(),
  desiredOutcome: text("desired_outcome"),
  investigationNotes: text("investigation_notes"),
  actionTaken: text("action_taken"),
  resolutionDate: timestamp("resolution_date"),
  responseProvided: boolean("response_provided").default(false),
  satisfactionRating: varchar("satisfaction_rating", { length: 20 }), // 'very_satisfied', 'satisfied', 'neutral', 'dissatisfied', 'very_dissatisfied'
  status: varchar("status", { length: 20 }).default("received"), // 'received', 'investigating', 'resolved', 'closed'
  assignedTo: varchar("assigned_to", { length: 255 }),
  ndisCommissionReported: boolean("ndis_commission_reported").default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const feedbackComplaintsRelations = relations(feedbackComplaints, ({ one }) => ({
  client: one(clients, {
    fields: [feedbackComplaints.clientId],
    references: [clients.id],
  }),
}));

export const insertFeedbackComplaintSchema = createInsertSchema(feedbackComplaints).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertFeedbackComplaint = z.infer<typeof insertFeedbackComplaintSchema>;
export type FeedbackComplaint = typeof feedbackComplaints.$inferSelect;

// Tax Expense Categories - Australian tax deductions for support workers
export const taxExpenseCategories = [
  'travel_local',
  'travel_interstate',
  'parking_tolls',
  'vehicle_expense',
  'phone_internet',
  'professional_development',
  'compliance_checks',
  'licencing_registration',
  'ppe_supplies',
  'admin_office',
  'marketing',
  'insurance',
  'subscriptions',
  'software',
  'other'
] as const;

export type TaxExpenseCategory = typeof taxExpenseCategories[number];

// Document Scope - distinguishes tax documents from other document types
export const documentScopes = ['general', 'tax_receipt', 'compliance'] as const;
export type DocumentScope = typeof documentScopes[number];

// Tax Receipts - For tracking business expenses and receipts for tax time
export const taxReceipts = pgTable("tax_receipts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  documentId: varchar("document_id").notNull().references(() => documents.id, { onDelete: 'cascade' }),
  expenseDate: timestamp("expense_date").notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  gstIncluded: boolean("gst_included").default(false),
  category: varchar("category", { length: 50 }).notNull(),
  notes: text("notes"),
  clientId: varchar("client_id").references(() => clients.id), // Optional: for client-related business expenses
  invoiceId: varchar("invoice_id").references(() => invoices.id), // Optional: link to invoice if billing client
  uploadedByAdminId: varchar("uploaded_by_admin_id").notNull().references(() => users.id),
  withholdingRate: decimal("withholding_rate", { precision: 5, scale: 2 }).default("20.00"), // Default 20% tax withholding
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => ({
  expenseDateIdx: index("tax_receipts_expense_date_idx").on(table.expenseDate),
  categoryIdx: index("tax_receipts_category_idx").on(table.category),
  clientExpenseIdx: index("tax_receipts_client_expense_idx").on(table.clientId, table.expenseDate),
  uploadedByIdx: index("tax_receipts_uploaded_by_idx").on(table.uploadedByAdminId),
}));

export const taxReceiptsRelations = relations(taxReceipts, ({ one }) => ({
  document: one(documents, {
    fields: [taxReceipts.documentId],
    references: [documents.id],
  }),
  client: one(clients, {
    fields: [taxReceipts.clientId],
    references: [clients.id],
  }),
  invoice: one(invoices, {
    fields: [taxReceipts.invoiceId],
    references: [invoices.id],
  }),
  uploadedBy: one(users, {
    fields: [taxReceipts.uploadedByAdminId],
    references: [users.id],
  }),
}));

export const insertTaxReceiptSchema = createInsertSchema(taxReceipts)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    expenseDate: z.coerce.date().max(new Date(), "Expense date cannot be in the future"),
    amount: z.string().refine((val) => parseFloat(val) > 0, "Amount must be greater than 0"),
    withholdingRate: z.string().optional().refine(
      (val) => !val || (parseFloat(val) >= 0 && parseFloat(val) <= 100),
      "Withholding rate must be between 0 and 100"
    ),
    category: z.enum(taxExpenseCategories),
  });

export type InsertTaxReceipt = z.infer<typeof insertTaxReceiptSchema>;
export type TaxReceipt = typeof taxReceipts.$inferSelect;
