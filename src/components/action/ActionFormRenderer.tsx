/**
 * Action Form Renderer Component
 * 
 * Automatically renders form fields based on action schema configuration.
 * Useful for dynamic form generation from schema definitions.
 */
import React from 'react';
import { ActionFormField } from './ActionFormField';
import { ActionFieldConfig } from '@/types/action-schema';
interface ActionFormRendererProps {
  fields: ActionFieldConfig[];
  formData: Record<string, any>;
  onFieldChange: (fieldName: string, value: any) => void;
  readOnly?: boolean;
  className?: string;
}
/**
 * Dynamic form renderer that creates form fields from configuration
 */
export function ActionFormRenderer({
  fields,
  formData,
  onFieldChange,
  readOnly = false,
  className = '',
}: ActionFormRendererProps) {
  if (!fields || fields.length === 0) {
    return null;
  }
  return (
    <div className={`space-y-4 ${className}`}>
      {fields.map((field) => (
        <ActionFormField
          key={field.name}
          name={field.name}
          label={field.label}
          type={field.type}
          required={field.required}
          readOnly={readOnly || field.readOnly}
          value={formData[field.name]}
          onChange={(value) => onFieldChange(field.name, value)}
          description={field.description}
          placeholder={field.placeholder}
          min={field.min}
          max={field.max}
          options={field.options}
        />
      ))}
    </div>
  );
}