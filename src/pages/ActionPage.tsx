/**
 * LoanReview Action Center Application
 * 
 * Professional Human-in-the-Loop interface for loan approval workflows.
 * Integrates with UiPath Action Center to display loan application data,
 * collect risk assessments, and capture approval decisions.
 */
import React from 'react';
import { useActionContext } from '@/hooks/useActionContext';
import { OutcomeButtons } from '@/components/action/OutcomeButtons';
import { ActionFormField, ReadOnlyField } from '@/components/action/ActionFormField';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, FileCheck, AlertCircle, Beaker, DollarSign } from 'lucide-react';
import { VBDataType } from '@/types/action-schema';
/**
 * Mock data for local development and testing
 * Simulates typical loan application data from automation
 */
const DEV_MOCK_DATA = {
  applicantName: 'Sarah Johnson',
  loanAmount: 75000,
};
/**
 * LoanReview Action Center Page
 * 
 * Main application interface that provides:
 * - Read-only display of loan application details
 * - Risk assessment form with validation
 * - Decision buttons for approval workflow
 * - Professional enterprise UI with information density
 */
export function ActionPage() {
  const {
    taskData,
    formData,
    isLoading,
    isReadOnly,
    isDevMode,
    error,
    updateField,
    completeTask,
  } = useActionContext({
    devMockData: DEV_MOCK_DATA,
  });
  // Loading state with professional spinner
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-600" />
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-900">Loading task data...</p>
            <p className="text-sm text-gray-500">Connecting to UiPath Action Center</p>
          </div>
        </div>
      </div>
    );
  }
  // Error state with actionable feedback
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-2xl mx-auto">
          <Alert variant="destructive" className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertTitle className="text-red-800">Connection Error</AlertTitle>
            <AlertDescription className="text-red-700">
              Failed to load task data from Action Center: {error.message}
              <br />
              <span className="text-sm mt-2 block">
                Please refresh the page or contact your system administrator if the problem persists.
              </span>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }
  // Form validation - risk factor is required and must be 1-10
  const riskFactor = formData.riskFactor;
  const isRiskFactorValid = riskFactor !== undefined && 
                           riskFactor !== null && 
                           riskFactor !== '' && 
                           Number(riskFactor) >= 1 && 
                           Number(riskFactor) <= 10;
  const isFormValid = isRiskFactorValid;
  // Format currency for display
  const formatCurrency = (amount: number | undefined): string => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Subtle gradient background for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 pointer-events-none" />
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        <div className="space-y-6">
          {/* Development mode indicator */}
          {isDevMode && (
            <Alert className="border-yellow-200 bg-yellow-50">
              <Beaker className="h-4 w-4 text-yellow-600" />
              <AlertTitle className="text-yellow-800 font-medium">Development Mode</AlertTitle>
              <AlertDescription className="text-yellow-700 text-sm">
                Running with mock data for testing. In production, data comes from UiPath Action Center.
              </AlertDescription>
            </Alert>
          )}
          {/* Header section with task icon and title */}
          <div className="flex items-center gap-4 pb-2">
            <div className="h-12 w-12 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
              <FileCheck className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-gray-900">
                {taskData?.title || 'Loan Application Review'}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Review application details and provide your assessment
              </p>
            </div>
          </div>
          {/* Read-only notice for completed tasks */}
          {isReadOnly && (
            <Alert className="border-gray-200 bg-gray-50">
              <AlertCircle className="h-4 w-4 text-gray-600" />
              <AlertTitle className="text-gray-800 font-medium">Read Only</AlertTitle>
              <AlertDescription className="text-gray-700 text-sm">
                This task has been completed and cannot be modified.
              </AlertDescription>
            </Alert>
          )}
          {/* Application Details Card - Inputs (read-only) */}
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-gray-600" />
                <CardTitle className="text-lg font-medium text-gray-900">Application Details</CardTitle>
              </div>
              <CardDescription className="text-sm text-gray-600">
                Information provided by the automation workflow
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="grid grid-cols-1 gap-4">
                <ReadOnlyField
                  label="Applicant Name"
                  value={formData.applicantName || 'Not provided'}
                />
                <ReadOnlyField
                  label="Loan Amount"
                  value={formatCurrency(formData.loanAmount)}
                />
              </div>
            </CardContent>
          </Card>
          {/* Assessment Card - Outputs (user input) */}
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-medium text-gray-900">Your Assessment</CardTitle>
              <CardDescription className="text-sm text-gray-600">
                Please provide your risk evaluation and any relevant comments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              {/* Risk Factor Input */}
              <div className="space-y-2">
                <ActionFormField
                  name="riskFactor"
                  label="Risk Factor"
                  type={VBDataType.Int32}
                  required={true}
                  readOnly={isReadOnly}
                  value={formData.riskFactor}
                  onChange={(value) => updateField('riskFactor', value)}
                  description="Enter a risk assessment value from 1 (low risk) to 10 (high risk)"
                  placeholder="Enter value 1-10"
                />
                {!isRiskFactorValid && formData.riskFactor !== undefined && formData.riskFactor !== '' && (
                  <p className="text-sm text-red-600">
                    Risk factor must be a number between 1 and 10
                  </p>
                )}
              </div>
              {/* Reviewer Comments */}
              <div className="space-y-2">
                <Label htmlFor="reviewerComments" className="text-sm font-medium text-gray-700">
                  Reviewer Comments
                </Label>
                <Textarea
                  id="reviewerComments"
                  value={formData.reviewerComments || ''}
                  onChange={(e) => updateField('reviewerComments', e.target.value)}
                  disabled={isReadOnly}
                  placeholder="Add any notes about your decision (optional)..."
                  className="min-h-[100px] text-sm border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500">
                  Optional: Provide context for your risk assessment or decision
                </p>
              </div>
            </CardContent>
          </Card>
          {/* Decision Card - Outcomes */}
          {!isReadOnly && (
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-medium text-gray-900">Decision</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Select an action to complete this loan review task
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <OutcomeButtons
                    outcomes={['Approve', 'Reject']}
                    onOutcome={completeTask}
                    disabled={!isFormValid}
                  />
                  {/* Form validation feedback */}
                  {!isFormValid && (
                    <div className="bg-gray-50 border border-gray-200 rounded-md p-3">
                      <p className="text-sm text-gray-700 font-medium mb-1">
                        Required fields missing:
                      </p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {!isRiskFactorValid && (
                          <li>• Risk Factor (must be between 1 and 10)</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
          {/* Footer */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              © Powered by UiPath
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ActionPage;