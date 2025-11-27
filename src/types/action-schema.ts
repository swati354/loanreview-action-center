/**
 * TypeScript definitions for Action Center schema
 * 
 * These types are generated from action-schema.json and provide
 * type safety for the Action Center integration.
 */
/**
 * Visual Basic data types supported by UiPath
 */
export enum VBDataType {
  String = 'string',
  Int32 = 'integer',
  Double = 'number',
  Boolean = 'boolean',
  DateTime = 'date',
}
/**
 * Theme options from Action Center
 */
export enum Theme {
  Light = 'light',
  Dark = 'dark',
}
/**
 * Task status from Action Center
 */
export enum TaskStatus {
  Pending = 'Pending',
  InProgress = 'InProgress',
  Completed = 'Completed',
  Failed = 'Failed',
}
/**
 * Input data structure - read-only data from automation
 */
export interface LoanInputs {
  /** Name of the loan applicant */
  applicantName: string;
  /** Requested loan amount in USD */
  loanAmount: number;
}
/**
 * Output data structure - data collected from user
 */
export interface LoanOutputs {
  /** Risk assessment score from 1 (low risk) to 10 (high risk) */
  riskFactor: number;
  /** Optional comments from the loan reviewer */
  reviewerComments?: string;
}
/**
 * InOut data structure - pre-filled data that user can modify
 */
export interface LoanInOuts {
  // No inOuts defined for this schema
}
/**
 * Available outcomes for task completion
 */
export type LoanOutcomes = 'Approve' | 'Reject';
/**
 * Combined form data structure
 */
export interface ActionFormData extends LoanInputs, LoanOutputs, LoanInOuts {}
/**
 * Task data structure from Action Center
 */
export interface ActionCenterData {
  taskId: number;
  title: string;
  status: TaskStatus;
  isReadOnly: boolean;
  data: ActionFormData;
  action: string;
  organizationUnitId: number;
  organizationUnitFullyQualifiedName: string;
  baseUrl: string;
  orgName: string;
  tenantName: string;
  token: string;
  language: string;
  theme: Theme;
  newToken?: string;
  newTheme?: Theme;
  newLanguage?: string;
}
/**
 * Action form field configuration
 */
export interface ActionFieldConfig {
  name: string;
  label: string;
  type: VBDataType;
  required: boolean;
  readOnly: boolean;
  description?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  options?: string[];
}