import React from 'react';

export const LessonProceedButton = ({
  canProceed,
  onProceed,
  label,
  disabledLabel = 'Complete the activity to continue',
  className = '',
}) => {
  return (
    <button
      type="button"
      disabled={!canProceed}
      onClick={onProceed}
      className={`w-full py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs rounded-2xl shadow-md transition disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none ${className}`}
    >
      {canProceed ? label : disabledLabel}
    </button>
  );
};

export default LessonProceedButton;
