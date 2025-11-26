import "./Card.css";

const Card = ({ children, title, className = "", hover = true, ...rest }) => {
  return (
    <div
      className={`glass-card ${hover ? "card-hover" : ""} ${className}`}
      {...rest}
    >
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
};

export default Card;
