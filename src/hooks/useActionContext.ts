/**
 * React hook for Action Center integration
 *
 * Provides state management and communication with UiPath Action Center
 * using the TaskEventsService from uipath-sdk.
 *
 * DEV MODE: When running outside Action Center (localhost), the hook
 * automatically uses mock data so you can test the UI without
 * being embedded in Action Center.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { getUiPathClient, initializeSdk, updateToken } from '../lib/uipath';
import {
  ActionCenterData,
  ActionFormData,
  Theme,
} from '../types/action-schema';

/**
 * Check if running in Action Center iframe
 * Returns false when running locally or in standalone mode
 */
function isRunningInActionCenter(): boolean {
  try {
    // If we're in an iframe and parent is different origin, we're likely in Action Center
    return window.self !== window.top;
  } catch {
    // Cross-origin iframe access throws error - we're in Action Center
    return true;
  }
}

/**
 * Default mock data for development mode
 * Override this by passing devMockData to useActionContext
 */
const DEFAULT_DEV_MOCK_DATA: ActionCenterData = {
  taskId: 12345,
  title: 'Development Task - Preview Mode',
  status: 'Pending' as any,
  isReadOnly: false,
  data: {},
  action: 'DevAction',
  organizationUnitId: 1,
  organizationUnitFullyQualifiedName: 'Dev/Test',
  baseUrl: 'https://cloud.uipath.com',
  orgName: 'dev-org',
  tenantName: 'dev-tenant',
  token: 'dev-token',
  language: 'en',
  theme: Theme.Light,
};

interface UseActionContextOptions {
  /**
   * Mock data for dev mode - use this to simulate Action Center data locally.
   * Pass your schema's input values here for testing.
   *
   * @example
   * ```tsx
   * const { formData } = useActionContext({
   *   devMockData: {
   *     applicantName: 'John Doe',
   *     loanAmount: 50000,
   *     creditScore: 720,
   *   }
   * });
   * ```
   */
  devMockData?: Record<string, unknown>;
}

interface UseActionContextResult {
  /** Current task data from Action Center */
  taskData: ActionCenterData | null;
  /** Current form data (inputs + outputs + inOuts) */
  formData: ActionFormData;
  /** Whether the hook is still initializing */
  isLoading: boolean;
  /** Whether the task is read-only (already completed) */
  isReadOnly: boolean;
  /** Current theme from Action Center */
  theme: Theme;
  /** Current language from Action Center */
  language: string;
  /** Any error that occurred */
  error: Error | null;
  /** Whether running in dev mode (not embedded in Action Center) */
  isDevMode: boolean;
  /** Update a single form field */
  updateField: (fieldName: string, value: unknown) => void;
  /** Update multiple form fields at once */
  updateFormData: (data: Partial<ActionFormData>) => void;
  /** Complete the task with an outcome */
  completeTask: (outcome: string) => void;
  /** Reset form to initial data */
  resetForm: () => void;
}

/**
 * Hook for managing Action Center communication and form state
 *
 * When running outside Action Center (dev mode), uses mock data automatically.
 * Pass devMockData option to customize the mock input values.
 *
 * @example
 * ```tsx
 * function MyActionApp() {
 *   const {
 *     formData,
 *     isLoading,
 *     isReadOnly,
 *     isDevMode,
 *     updateField,
 *     completeTask,
 *   } = useActionContext({
 *     // Mock data for local development
 *     devMockData: {
 *       applicantName: 'John Doe',
 *       loanAmount: 50000,
 *     }
 *   });
 *
 *   if (isLoading) return <div>Loading...</div>;
 *
 *   return (
 *     <div>
 *       {isDevMode && <div className="bg-yellow-100 p-2">Dev Mode</div>}
 *       <input
 *         value={formData.comments || ''}
 *         onChange={(e) => updateField('comments', e.target.value)}
 *         disabled={isReadOnly}
 *       />
 *       <button onClick={() => completeTask('Approve')}>Approve</button>
 *     </div>
 *   );
 * }
 * ```
 */
export function useActionContext(options: UseActionContextOptions = {}): UseActionContextResult {
  const { devMockData } = options;

  const [taskData, setTaskData] = useState<ActionCenterData | null>(null);
  const [formData, setFormData] = useState<ActionFormData>({});
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<Theme>(Theme.Light);
  const [language, setLanguage] = useState('en');
  const [error, setError] = useState<Error | null>(null);
  const [isDevMode, setIsDevMode] = useState(false);

  const initialDataRef = useRef<ActionFormData>({});
  const isInitializedRef = useRef(false);

  // Handle incoming messages from Action Center
  const handleActionCenterMessage = useCallback((data: ActionCenterData) => {
    console.log('[Action Context] Received data from Action Center:', data);

    // Update task data
    setTaskData(data);

    // Initialize SDK with Action Center credentials
    if (data.baseUrl && data.orgName && data.tenantName && data.token) {
      initializeSdk({
        baseUrl: data.baseUrl,
        orgName: data.orgName,
        tenantName: data.tenantName,
        token: data.token,
      });
    }

    // Handle token refresh
    if (data.newToken) {
      updateToken(data.newToken);
    }

    // Handle theme change
    if (data.newTheme) {
      setTheme(data.newTheme as Theme);
    } else if (data.theme) {
      setTheme(data.theme);
    }

    // Handle language change
    if (data.newLanguage) {
      setLanguage(data.newLanguage);
    } else if (data.language) {
      setLanguage(data.language);
    }

    // Set form data from Action Center data
    if (data.data) {
      setFormData(data.data as ActionFormData);
      initialDataRef.current = data.data as ActionFormData;
    }

    setIsLoading(false);
  }, []);

  // Initialize - either connect to Action Center or use dev mode
  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    // Check if we're running in Action Center
    const inActionCenter = isRunningInActionCenter();

    if (!inActionCenter) {
      // DEV MODE: Use mock data for local development
      console.log('[Action Context] Dev mode - using mock data');
      setIsDevMode(true);

      const mockData: ActionCenterData = {
        ...DEFAULT_DEV_MOCK_DATA,
        data: devMockData || {},
      };

      setTaskData(mockData);
      setFormData(mockData.data as ActionFormData);
      initialDataRef.current = mockData.data as ActionFormData;
      setTheme(mockData.theme);
      setLanguage(mockData.language);
      setIsLoading(false);
      return;
    }

    // PRODUCTION MODE: Connect to Action Center
    const sdk = getUiPathClient();

    try {
      // Subscribe to Action Center events
      sdk.taskEvents.getTaskDetailsFromActionCenter(handleActionCenterMessage);

      // Signal to Action Center that we're ready
      sdk.taskEvents.initializeInActionCenter();

      console.log('[Action Context] Initialized and waiting for Action Center data');
    } catch (err) {
      console.error('[Action Context] Failed to initialize:', err);
      setError(err instanceof Error ? err : new Error('Failed to initialize Action Center connection'));
      setIsLoading(false);
    }
  }, [handleActionCenterMessage, devMockData]);

  // Update a single field and notify Action Center
  const updateField = useCallback((fieldName: string, value: unknown) => {
    setFormData((prev) => {
      const updated = { ...prev, [fieldName]: value };

      // Only notify Action Center in production mode
      if (!isDevMode) {
        const sdk = getUiPathClient();
        sdk.taskEvents.dataChanged(updated);
      } else {
        console.log('[Action Context] Dev mode - field updated:', fieldName, value);
      }

      return updated;
    });
  }, [isDevMode]);

  // Update multiple fields at once
  const updateFormData = useCallback((data: Partial<ActionFormData>) => {
    setFormData((prev) => {
      const updated = { ...prev, ...data };

      // Only notify Action Center in production mode
      if (!isDevMode) {
        const sdk = getUiPathClient();
        sdk.taskEvents.dataChanged(updated);
      } else {
        console.log('[Action Context] Dev mode - form updated:', data);
      }

      return updated;
    });
  }, [isDevMode]);

  // Complete the task with an outcome
  const completeTask = useCallback((outcome: string) => {
    console.log('[Action Context] Completing task with outcome:', outcome, formData);

    if (!isDevMode) {
      const sdk = getUiPathClient();
      sdk.taskEvents.completeTask(outcome, formData);
    } else {
      // In dev mode, show an alert or log
      console.log('[Action Context] Dev mode - task would complete with:', { outcome, formData });
      alert(`Dev Mode: Task completed with outcome "${outcome}"\n\nForm Data:\n${JSON.stringify(formData, null, 2)}`);
    }
  }, [formData, isDevMode]);

  // Reset form to initial data
  const resetForm = useCallback(() => {
    setFormData(initialDataRef.current);

    if (!isDevMode) {
      const sdk = getUiPathClient();
      sdk.taskEvents.dataChanged(initialDataRef.current);
    }
  }, [isDevMode]);

  return {
    taskData,
    formData,
    isLoading,
    isReadOnly: taskData?.isReadOnly ?? false,
    theme,
    language,
    error,
    isDevMode,
    updateField,
    updateFormData,
    completeTask,
    resetForm,
  };
}

/**
 * Hook to get just the theme from Action Center
 * Useful for components that only need theme info
 */
export function useActionTheme(): Theme {
  const { theme } = useActionContext();
  return theme;
}

/**
 * Hook to check if the task is read-only
 */
export function useIsReadOnly(): boolean {
  const { isReadOnly } = useActionContext();
  return isReadOnly;
}
