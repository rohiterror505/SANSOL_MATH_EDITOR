import React, { useState } from "react";

const TableSelector = ({ onInsert, onClose }) => {
  const [hover, setHover] = useState({ r: 0, c: 0 });
  const SIZE = 10;

  return (
    <>
      {/* Overlay */}
      <div
        className="table-overlay"
        onClick={onClose}
      />

      {/* Popover */}
      <div
        className="table-selector-popover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid-container">
          {Array.from({ length: SIZE }).map((_, r) => (
            <div key={r} className="grid-row">
              {Array.from({ length: SIZE }).map((_, c) => (
                <div
                  key={c}
                  className={`grid-cell ${
                    r < hover.r && c < hover.c ? "active" : ""
                  }`}
                  onMouseEnter={() => setHover({ r: r + 1, c: c + 1 })}
                  onClick={() => onInsert(hover.r, hover.c)}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="grid-label">
          {hover.r ? `${hover.r} × ${hover.c}` : "Select table size"}
        </div>
      </div>
    </>
  );
};

export default TableSelector;
// import React, { useState } from "react";

// const TableSelector = ({ onInsert, onClose }) => {
//   const [rows, setRows] = useState(2);
//   const [cols, setCols] = useState(2);

//   return (
//     <div className="table-selector">
//       <label>
//         Rows:
//         <input
//           type="number"
//           min="1"
//           value={rows}
//           onChange={(e) => setRows(+e.target.value)}
//         />
//       </label>

//       <label>
//         Columns:
//         <input
//           type="number"
//           min="1"
//           value={cols}
//           onChange={(e) => setCols(+e.target.value)}
//         />
//       </label>

//       <button onClick={() => onInsert(rows, cols)}>Insert</button>
//       <button onClick={onClose}>Cancel</button>
//     </div>
//   );
// };

// export default TableSelector;
