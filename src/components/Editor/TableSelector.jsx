import React, { useState } from "react";
import "../../styles/Editor.css"; // Ensure styles are imported

const TableSelector = ({ onInsert, onClose }) => {
  const [hoverState, setHoverState] = useState({ r: 0, c: 0 });
  const GRID_SIZE = 10; // 10x10 Grid like MS Word

  return (
    <>
      {/* Invisible overlay to close when clicking outside */}
      <div className="table-overlay" onClick={onClose} />

      <div className="table-selector-popover" onClick={(e) => e.stopPropagation()}>
        {/* Header shows current selection size */}
        <div className="picker-header">
          {hoverState.r > 0 ? `${hoverState.r} x ${hoverState.c} Table` : "Insert Table"}
        </div>

        <div className="grid-container" onMouseLeave={() => setHoverState({ r: 0, c: 0 })}>
          {Array.from({ length: GRID_SIZE }).map((_, rowIndex) => (
            <div key={rowIndex} className="grid-row">
              {Array.from({ length: GRID_SIZE }).map((_, colIndex) => {
                const r = rowIndex + 1;
                const c = colIndex + 1;
                
                // Logic: Is this cell inside the hover rectangle?
                const isActive = r <= hoverState.r && c <= hoverState.c;

                return (
                  <div
                    key={colIndex}
                    className={`grid-cell ${isActive ? "active" : ""}`}
                    onMouseEnter={() => setHoverState({ r, c })}
                    onClick={() => onInsert(r, c)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TableSelector;