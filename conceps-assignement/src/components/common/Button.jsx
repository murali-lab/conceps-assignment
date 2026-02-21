
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  full = false,
  loading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...rest
}) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : size === 'icon' ? 'btn-icon' : '',
    full ? 'btn-full' : '',
    loading ? 'btn-loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} disabled={disabled || loading} {...rest}>
      {loading ? (
        <span className="btn-spinner" />
      ) : (
        <>
          {leftIcon && <span className="btn-left-icon" style={{ display: 'flex' }}>{leftIcon}</span>}
          {children}
          {rightIcon && <span className="btn-right-icon" style={{ display: 'flex' }}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
