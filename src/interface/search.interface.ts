export interface ResourceAvailable {
  client_rate: number;
  id: number;
  department: string;
  primary_skills: [{ id: number; name: string }];
  skills: [{ id: number; name: string }];
  total_experience: number;
  resource_current_city: string;
  resource_current_country: string;
  relevant_experience: number;
  email: string;
  education: {
    degree: string;
    major: string;
    start_date: string;
    end_date: string;
    score: number;
  }[];
  projects: Project[];

  hns_code: string;
  user: User;
  current_poc: number;
}

export interface User {
  id: number;
  name: string;
  phone_number: string;
  email: string;
  company_name: string;
  country_code: string;
  profile_picture_url: string;
  role: string;
  sub_role: string;
}

export interface shortlistResource {
  id: number;
  isSelected: boolean;
  resource_details: ResourceAvailable;
  shortlisted_by: number;
  resource_id: number;
  manager_id: number;
  manager_name: string;
  hr_id: number;
  client_id: number;
  interview: InterviewType[];
  unavailablities: UnavailabilityType[];
}

export interface ResourceRaisePurchaseDataProps extends shortlistResource {
  department: number | null;
  project: number | null;
  startDate: Date;
  endDate: Date;
}

export interface DepartMentProps {
  department_name: string;
  id: number;
}
export interface ProjectProps {
  project_name: string;
  id: number;
}

export interface InterviewType {
  add_interviewer: string[];
  cancelled: boolean;
  cancelled_by: number | null;
  cancelled_time: string | null;
  client_id: number;
  client_joined: boolean;
  comment: string | null;
  created_at: string;
  description: string | null;
  reason: string | null;
  end_date_time: string;
  hr_id: number;
  id: number;
  manager_id: number;
  meeting_link: string | null;
  rating: number | null;
  rating_added_date_time: string | null;
  resource_id: number;
  resource_joined: boolean;
  scheduled_by: number | null;
  start_date_time: string;
  title: string | null;
}

export interface UnavailabilityType {
  id: number;
}

export interface Project {
  id: number;
  name: string;
  duration: string;
  start_date: string;
  end_date: string;
  tools: string;
  client: string;
  description?: string;
}

export type PoDate = {
  id: number;
  start_date: string;
  end_date: string;
  reason: string | null;
};

export interface hiredresourcerate {
  apply: boolean;
  apply_from_date: string;
  apply_on_client: boolean;
  apply_on_vendor: boolean;
  client_rate: number;
  client_rate_updated_date_time: string;
  created_date_time: string;
  id: number;
  vendor_rate_updated_date_time: string;
}

export interface hiredresourcesdetail {
  id: number;
  resource_id: number;
  po_date: PoDate[];
  start_date: Date | string;
  end_date: Date | string;
  department_name: string;
  project_name: string;
  name?: string;
  skills?: { id: number; name: string }[];
  primary_skills?: { id: number; name: string }[];
  total_experience?: number;
  relevant_experience?: number;
  hns_code: string;
  verified: boolean;
  resource_rate: hiredresourcerate[];
}

export type Temp_rate_and_date_revision = {
  id: number;
  created: string;

  current_end_date: null | string;
  current_client_rate: null | number;
  current_vendor_rate: null | number;

  effective_from: null | string;
  hired_resource: [number];
  new_client_rate: null | number;
  new_end_date: string | null;
  new_vendor_rate: null;
  poc: [number];
  reason: null | string;
  sow_uploaded: null | boolean;
  type: "RATE" | "DATE";
  procurement_approval: null | boolean;
  note_for_procurement_approval_rejection: null | string;
  revision_status: null | boolean;
  sent_for_review_reason: null | string;
};

export type PoDocs = {
  client_po: number;
  created: string;
  current_status: boolean;
  id: number;
  file_name: string;
  po_url: string;
};

export type SowDocs = {
  client_po: number;
  created: string;
  current_status: boolean;
  id: number;
  file_name: string;
  sow_url: string;
};

export type clientProcurementType = {
  approve: boolean | null;
  approved_by: string | null;
  approved_date_time: string | null;
  client_id: number;
  created_date_time: string; // ISO timestamp
  end_date: string; // dd-MM-yyyy
  hired_resources_detail: hiredresourcesdetail[];
  id: number;
  manager_id: number;
  manager_name: string;
  note: string | null;
  note_date_time: string | null;
  note_for_procurement: string | null;
  note_for_procurement_approval_rejection: string | null;
  note_for_poc_rejection: string | null;
  sent_for_review_reason: string | null;
  previous_end_date: string | null;
  pro_approval_date_time: string | null;
  procurement_approval: boolean | null;
  reference_id: string | null;
  revised_approve: boolean | null;
  revised_procurement_approval: boolean | null;
  start_date: string; // dd-MM-yyyy
  status: string; // e.g. "CREATED"
  updated_date_time: string | null;
  temp_rate_and_date_revisions: Temp_rate_and_date_revision[];
  po_docs: PoDocs[];
  sow_docs: SowDocs[];
};

export interface clientMainTimesheetsType {
  id: number;
  client_po: number;
  vendor_po: number;
  resource_id: number;
  created_at: string;
  week_number: number;
  year: number;
  timesheet: clientTimesheetsType[];
}

export interface clientTimesheetsType {
  id: number;
  hours: number;
  date: string;
  for_date: string;
  approve: boolean | null;
  approve_date_time: string;
  client_note: string;

  resource_id: number;

  vendor_invoice_raised_automatically: boolean | null;
  vendor_invoice_raised_manually: boolean | null;

  client_invoice_raised_automatically: null | boolean;
  client_invoice_raised_manually: null | boolean;
  client_invoice_raise_date_time: null | string;

  conflict_raised: null | boolean;
  conflict_raised_date_time: null | string;
  conflict_resolved: null | boolean;
  first_approval_date_time?: string;
}

export interface InvoicesTimeSheetDataType {
  id: number;
  associated_rate: number;
  hour: number;
  invoice_client: number;
  resource_id: number;
  timesheet: number;
  timesheet_detail: clientTimesheetsType;
}

export interface InvoicesPurchaseOrderType {
  id: number;
  approved_by: boolean;
  approved_date_time: string;
  client_id: number;
  created_date_time: string;
  end_date: string;
  hired_resources_detail: hiredresourcesdetail[];
  manager_id: number;
  reference_id: string;
  start_date: string;
  updated_date_time: boolean;
}

export interface InvoicesTaxes {
  id: number;
  tax_name: string;
  tax_percentage: string;
  tax_value: string;
}

export interface InvoicesAllDataType {
  id: number;
  client_id: number;
  associated_timesheets: InvoicesTimeSheetDataType[];
  client_purchase_order: InvoicesPurchaseOrderType;
  taxes: InvoicesTaxes[];
  confirm_payment: null | boolean;
  confirm_payment_date_time: null | string;
  created_at: string;
  invoice_amount: string;
  invoice_date: string;
  invoice_name: string;
  invoice_url: null | string;
  invoice_url_generated_on: null | string;
  invoice_week: number;
  invoice_year: number;
  paid_amount: null | boolean;
  reference_id: string;
  reject_reason: null | string;
  tds_amount: null | string;
  tds_deducted: null | boolean;
  tds_percentage: string;
  total_invoice_value: string;
  transaction_date: null | string;
  transaction_id: string;
  transaction_id_updated_on: string;
}

export type TimesheetResourceMetaInfo = [string, string, string, string | null];

export type TimesheetResources = {
  [key: number]: TimesheetResourceMetaInfo;
};
