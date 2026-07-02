// Small reusable wrapper that marks an element for scroll-reveal
// animation (see useScrollReveal hook). Pass `as` to change the
// rendered tag and `delay` (seconds) to stagger groups of items.
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  return (
    <Tag
      data-reveal
      className={className}
      style={{ '--reveal-delay': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
