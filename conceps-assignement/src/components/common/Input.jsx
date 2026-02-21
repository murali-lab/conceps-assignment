import { forwardRef } from 'react';

const Input = forwardRef(function Input({
  label,
  id,
  type = 'text',
  error,
  hint,
  leftIcon,
  rightIcon,
  labelRight,
  as: Tag = 'input',
  children,
  className = '',
  required,
  ...rest
}, ref) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const hasError   = !!error;

  const inputClass = [
    'form-input',
    leftIcon  ? 'has-icon-left'  : '',
    rightIcon ? 'has-icon-right' : '',
    hasError  ? 'input-error'    : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="form-group">
      {label && (
        <div className="form-label-row">
          <label className="form-label" htmlFor={inputId}>
            {label}{required && <span style={{ color: 'var(--brand)', marginLeft: 2 }}>*</span>}
          </label>
          {labelRight}
        </div>
      )}
      <div className="input-wrapper">
        {leftIcon && (
          <span className="input-icon-left" style={{ width: 16, height: 16 }}>
            {leftIcon}
          </span>
        )}
        <Tag
          id={inputId}
          ref={ref}
          className={inputClass}
          type={Tag === 'input' ? type : undefined}
          aria-invalid={hasError}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          {...rest}
        >
          {children}
        </Tag>
        {rightIcon && (
          <span className="input-icon-right" style={{ width: 16, height: 16 }}>
            {rightIcon}
          </span>
        )}
      </div>
      {error && (
        <span id={`${inputId}-error`} className="form-error-text" role="alert">
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={`${inputId}-hint`} className="form-hint">
          {hint}
        </span>
      )}
    </div>
  );
});

export default Input;
