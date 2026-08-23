import { useId } from 'react';
import { FiChevronDown } from 'react-icons/fi';

/**
 * @param {string} label
 * @param {{ value: string, label: string }[]} options
 * @param {string} error
 */
export default function Select({ label, options, error, className = '', id, ...rest }) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-ink-light dark:text-ink-dark mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          className={`
            w-full appearance-none rounded-xl border bg-surface-light-raised dark:bg-surface-dark-raised
            text-ink-light dark:text-ink-dark px-3.5 py-2.5 pr-9 text-sm transition-colors
            focus-visible:ring-2 focus-visible:ring-primary-500
            ${error ? 'border-danger' : 'border-border-light dark:border-border-dark focus:border-primary-500'}
            ${className}
          `}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FiChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-light-muted dark:text-ink-dark-muted"
        />
      </div>
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}
