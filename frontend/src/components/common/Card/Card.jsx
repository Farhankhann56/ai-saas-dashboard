/**
 * Generic surface container. Keep this free of any feature-specific logic —
 * feature components should compose Card, not extend it.
 *
 * @param {boolean} hoverable - lifts slightly on hover, for clickable cards
 * @param {'none'|'sm'|'md'|'lg'} padding
 */
const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  hoverable = false,
  padding = 'md',
  className = '',
  as: Component = 'div',
  ...rest
}) {
  return (
    <Component
      className={`
        rounded-2xl border border-border-light dark:border-border-dark
        bg-surface-light-raised dark:bg-surface-dark-raised
        shadow-soft
        ${hoverable ? 'transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-raised' : ''}
        ${PADDING_CLASSES[padding]}
        ${className}
      `}
      {...rest}
    >
      {children}
    </Component>
  );
}
