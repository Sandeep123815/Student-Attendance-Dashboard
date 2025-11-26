import React from "react";
import "./Toggle.css";

/**
 * Reusable Toggle Component for Present/Absent marking
 * @param {boolean} checked - Toggle state (true = Present, false = Absent)
 * @param {function} onChange - Change handler
 * @param {string} label - Optional label text
 * @param {boolean} disabled - Whether toggle is disabled
 */
const Toggle = ({ checked, onChange, label, disabled = false, ...rest }) => {
  return (
    <div className="toggle-container">
      <label className={`toggle-wrapper ${disabled ? "disabled" : ""}`}>
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="toggle-input"
          {...rest}
        />
        <span className="toggle-slider">
          <span className="toggle-label-left">Absent</span>
          <span className="toggle-label-right">Present</span>
        </span>
      </label>
      {label && <span className="toggle-text">{label}</span>}
    </div>
  );
};

export default Toggle;
