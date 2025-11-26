import "./Button.css";

const Button = ({
  variant = "primary",
  children,
  onClick,
  disabled = false,
  loading = false,
  type = "button",
  size = "md",
  className = "",
  ...rest
}) => {
  const buttonClasses = `btn btn-${variant} btn-${size} ${className}`.trim();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClasses}
      {...rest}
    >
      {loading && <span className="spinner"></span>}
      {children}
    </button>
  );
};

export default Button;
