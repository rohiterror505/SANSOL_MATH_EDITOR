// import React, { useState } from "react";

// const TablePicker = ({ onInsert, onClose }) => {
//   const [hover, setHover] = useState({ rows: 0, cols: 0 });
//   const [includeHeader, setIncludeHeader] = useState(true);
//   const MAX_SIZE = 8;

//   const handleInsert = (rows, cols) => {
//     console.log(`TablePicker: Inserting ${rows}x${cols} table with header: ${includeHeader}`);
//     onInsert(rows, cols, includeHeader);
//   };

//   const handleButtonInsert = () => {
//     if (hover.rows > 0 && hover.cols > 0) {
//       handleInsert(hover.rows, hover.cols);
//     }
//   };

//   return (
//     <div className="modal-overlay" onClick={onClose}>
//       <div className="modal-content table-picker-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="modal-header">
//           <h3>Insert Table</h3>
//           <button className="close-btn" onClick={onClose}>×</button>
//         </div>

//         <div className="picker-container">
//           <div className="picker-instructions">
//             <p>Select table size by clicking or hovering over the grid:</p>
//           </div>

//           <div className="table-grid-container">
//             <div className="table-grid">
//               {Array.from({ length: MAX_SIZE }).map((_, row) =>
//                 Array.from({ length: MAX_SIZE }).map((_, col) => (
//                   <div
//                     key={`${row}-${col}`}
//                     className={`grid-cell ${
//                       row < hover.rows && col < hover.cols ? "active" : ""
//                     }`}
//                     onMouseEnter={() => setHover({ rows: row + 1, cols: col + 1 })}
//                     onClick={() => handleInsert(row + 1, col + 1)}
//                     title={`${row + 1} × ${col + 1} table`}
//                   />
//                 ))
//               )}
//             </div>
//           </div>

//           <div className="picker-info">
//             {hover.rows > 0 && hover.cols > 0 ? (
//               <div className="selection-info">
//                 <div className="selection-size">
//                   <span className="size-label">Selected:</span>
//                   <span className="size-value">{hover.rows} × {hover.cols}</span>
//                 </div>
//                 <div className="selection-details">
//                   {hover.rows} row{hover.rows !== 1 ? 's' : ''}, {hover.cols} column{hover.cols !== 1 ? 's' : ''}
//                   {includeHeader && " (with header row)"}
//                 </div>
//               </div>
//             ) : (
//               <div className="hint">
//                 <span>Hover over the grid to select table size</span>
//                 <small>Click any cell to insert immediately</small>
//               </div>
//             )}
//           </div>

//           <div className="table-options">
//             <div className="option-group">
//               <h4>Table Options</h4>
//               <div className="option">
//                 <label className="checkbox-label">
//                   <input
//                     type="checkbox"
//                     checked={includeHeader}
//                     onChange={(e) => setIncludeHeader(e.target.checked)}
//                   />
//                   <span className="checkbox-custom"></span>
//                   Include header row
//                 </label>
//                 <small className="option-hint">First row will use &lt;th&gt; tags</small>
//               </div>
//             </div>
//           </div>

//           <div className="quick-sizes">
//             <h4>Quick Sizes</h4>
//             <div className="quick-size-buttons">
//               {[
//                 { label: "2×2", rows: 2, cols: 2 },
//                 { label: "3×3", rows: 3, cols: 3 },
//                 { label: "4×4", rows: 4, cols: 4 },
//                 { label: "3×5", rows: 3, cols: 5 },
//                 { label: "5×3", rows: 5, cols: 3 },
//                 { label: "4×6", rows: 4, cols: 6 },
//               ].map((size) => (
//                 <button
//                   key={size.label}
//                   className="quick-size-btn"
//                   onClick={() => {
//                     setHover({ rows: size.rows, cols: size.cols });
//                     handleInsert(size.rows, size.cols);
//                   }}
//                   title={`Insert ${size.rows} × ${size.cols} table`}
//                 >
//                   {size.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="modal-actions">
//             <button
//               className="btn btn-primary"
//               onClick={handleButtonInsert}
//               disabled={!hover.rows || !hover.cols}
//             >
//               <span className="btn-icon">📊</span>
//               Insert {hover.rows && hover.cols ? `${hover.rows}×${hover.cols}` : ""} Table
//             </button>
//             <button className="btn btn-secondary" onClick={onClose}>
//               Cancel
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TablePicker;