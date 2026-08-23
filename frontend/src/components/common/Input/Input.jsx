import { forwardRef, useId } from 'react';

/**
 * Base form input. Always renders a real <label> tied to the input via id,
 * and surfaces validation errors in the interface's voice (what happened +
 * what to do), not a person's.
 *
 * @param {string} label
 * @param {string} error - error message to show below the input, if any
 * @param {string} hint - helper text shown when there's no error
 * @param {React.ReactNode} leftIcon
 */
const Input = forwardRef(function Input(
  { label, error, hint, leftIcon = null, className = '', id, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink-light dark:text-ink-dark mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light-muted dark:text-ink-dark-muted">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={`
            w-full rounded-xl border bg-surface-light-raised dark:bg-surface-dark-raised
            text-ink-light dark:text-ink-dark placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted
            px-3.5 py-2.5 text-sm transition-colors
            focus-visible:ring-2 focus-visible:ring-primary-500
            ${leftIcon ? 'pl-10' : ''}
            ${error ? 'border-danger' : 'border-border-light dark:border-border-dark focus:border-primary-500'}
            ${className}
          `}
          {...rest}
        />
      </div>
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-ink-light-muted dark:text-ink-dark-muted">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Input;
