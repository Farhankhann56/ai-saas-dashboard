const SIZE_CLASSES = {
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-2',
  lg: 'w-9 h-9 border-[3px]',
};

/**
 * @param {'sm'|'md'|'lg'} size
 */
export default function Spinner({ size = 'md', className = '' }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`
        inline-block rounded-full border-current border-t-transparent animate-spin
        text-primary-500
        ${SIZE_CLASSES[size]}
        ${className}
      `}
    />
  );
}
