/**
 * Action Form Field Components
 * 
 * Provides form field components for Action Center integration:
 * - ActionFormField: Dynamic form field based on VB data type
 * - ReadOnlyField: Display-only field for input data
 */
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { VBDataType } from '@/types/action-schema';
interface ActionFormFieldProps {
  name: string;
  label: string;
  type: VBDataType;
  required: boolean;
  readOnly: boolean;
  value: any;
  onChange: (value: any) => void;
  description?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  options?: string[];
}
/**
 * Dynamic form field component that renders appropriate input based on VB data type
 */
export function ActionFormField({
  name,
  label,
  type,
  required,
  readOnly,
  value,
  onChange,
  description,
  placeholder,
  min,
  max,
  options,
}: ActionFormFieldProps) {
  const handleChange = (newValue: any) => {
    if (!readOnly) {
      onChange(newValue);
    }
  };
  const renderField = () => {
    switch (type) {
      case VBDataType.String:
        if (options && options.length > 0) {
          // Select dropdown for string with options
          return (
            <select
              id={name}
              value={value || ''}
              onChange={(e) => handleChange(e.target.value)}
              disabled={readOnly}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select...</option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          );
        }
        // Regular text input or textarea for long strings
        if (description && description.toLowerCase().includes('comment')) {
          return (
            <Textarea
              id={name}
              value={value || ''}
              onChange={(e) => handleChange(e.target.value)}
              disabled={readOnly}
              placeholder={placeholder}
              className="min-h-[80px]"
            />
          );
        }
        return (
          <Input
            id={name}
            type="text"
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            disabled={readOnly}
            placeholder={placeholder}
          />
        );
      case VBDataType.Int32:
        return (
          <Input
            id={name}
            type="number"
            value={value || ''}
            onChange={(e) => handleChange(parseInt(e.target.value) || undefined)}
            disabled={readOnly}
            placeholder={placeholder}
            min={min}
            max={max}
            step="1"
          />
        );
      case VBDataType.Double:
        return (
          <Input
            id={name}
            type="number"
            value={value || ''}
            onChange={(e) => handleChange(parseFloat(e.target.value) || undefined)}
            disabled={readOnly}
            placeholder={placeholder}
            min={min}
            max={max}
            step="0.01"
          />
        );
      case VBDataType.Boolean:
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={name}
              checked={value || false}
              onCheckedChange={handleChange}
              disabled={readOnly}
            />
            <Label htmlFor={name} className="text-sm font-normal">
              {label}
            </Label>
          </div>
        );
      case VBDataType.DateTime:
        return (
          <Input
            id={name}
            type="datetime-local"
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            disabled={readOnly}
          />
        );
      default:
        return (
          <Input
            id={name}
            type="text"
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            disabled={readOnly}
            placeholder={placeholder}
          />
        );
    }
  };
  // For boolean fields, the label is handled within the checkbox
  if (type === VBDataType.Boolean) {
    return (
      <div className="space-y-2">
        {renderField()}
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {renderField()}
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
interface ReadOnlyFieldProps {
  label: string;
  value: string | number | boolean | undefined | null;
  className?: string;
}
/**
 * Read-only field component for displaying input data
 */
export function ReadOnlyField({ label, value, className = '' }: ReadOnlyFieldProps) {
  const displayValue = () => {
    if (value === null || value === undefined) {
      return 'N/A';
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return String(value);
  };
  return (
    <div className={`space-y-2 ${className}`}>
      <Label className="text-sm font-medium text-gray-700">{label}</Label>
      <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-900">
        {displayValue()}
      </div>
    </div>
  );
}