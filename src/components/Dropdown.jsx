import React, { useState, useRef, useEffect } from "react";
import "./Dropdown.css";

export default function Dropdown({ value, options, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="dropdown" ref={ref}>
      <button
        className={`dropdown__trigger ${open ? "dropdown__trigger--open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value || placeholder}</span>
        <svg
          className={`dropdown__chevron ${open ? "dropdown__chevron--up" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul className="dropdown__menu" role="listbox">
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <li
                key={opt}
                className={`dropdown__item ${selected ? "dropdown__item--selected" : ""}`}
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
              >
                {selected && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginRight: 8, flexShrink: 0 }}>
                    <path d="M2 7l4 4 6-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {!selected && <span style={{ width: 22, display: "inline-block" }} />}
                {opt}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
