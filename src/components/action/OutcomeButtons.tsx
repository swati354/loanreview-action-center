/**
 * Outcome Buttons Component
 * 
 * Renders outcome buttons for Action Center task completion.
 * Automatically applies appropriate styling and icons based on outcome names.
 */
import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, X, AlertTriangle, ArrowRight } from 'lucide-react';
interface OutcomeButtonsProps {
  outcomes: string[];
  onOutcome: (outcome: string) => void;
  disabled?: boolean;
  className?: string;
}
/**
 * Get appropriate styling and icon for outcome button
 */
function getOutcomeStyle(outcome: string) {
  const lowerOutcome = outcome.toLowerCase();
  if (lowerOutcome.includes('approve') || lowerOutcome.includes('accept') || lowerOutcome.includes('confirm')) {
    return {
      variant: 'default' as const,
      className: 'bg-green-600 hover:bg-green-700 text-white',
      icon: Check,
    };
  }
  if (lowerOutcome.includes('reject') || lowerOutcome.includes('deny') || lowerOutcome.includes('decline')) {
    return {
      variant: 'destructive' as const,
      className: '',
      icon: X,
    };
  }
  if (lowerOutcome.includes('escalate') || lowerOutcome.includes('review') || lowerOutcome.includes('flag')) {
    return {
      variant: 'outline' as const,
      className: 'border-yellow-500 text-yellow-700 hover:bg-yellow-50',
      icon: AlertTriangle,
    };
  }
  // Default styling for other outcomes
  return {
    variant: 'outline' as const,
    className: '',
    icon: ArrowRight,
  };
}
/**
 * Outcome buttons component for Action Center task completion
 */
export function OutcomeButtons({
  outcomes,
  onOutcome,
  disabled = false,
  className = '',
}: OutcomeButtonsProps) {
  if (!outcomes || outcomes.length === 0) {
    return null;
  }
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {outcomes.map((outcome) => {
        const style = getOutcomeStyle(outcome);
        const Icon = style.icon;
        return (
          <Button
            key={outcome}
            variant={style.variant}
            onClick={() => onOutcome(outcome)}
            disabled={disabled}
            className={`flex items-center gap-2 px-6 py-2 font-medium ${style.className}`}
          >
            <Icon className="h-4 w-4" />
            {outcome}
          </Button>
        );
      })}
    </div>
  );
}