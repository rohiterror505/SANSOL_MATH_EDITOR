import React from "react";

const EditorToolbar = ({
  onBold,
  onItalic,
  onUnderline,
  onTableClick,
  onMathClick,
  onClearFormatting,

  mathSize,
  onMathSizeChange,

  tableActive,
  onAddRowAbove,
  onAddRowBelow,
  onAddColLeft,
  onAddColRight,
  onDeleteRow,
  onDeleteCol,
  onDeleteTable,
}) => {
  return (
    <div className="editor-toolbar">
      <button onClick={onBold}>B</button>
      <button onClick={onItalic}>I</button>
      <button onClick={onUnderline}>U</button>

      <button onClick={onClearFormatting}>Clear</button>

      <select
        value={mathSize}
        onChange={(e) => onMathSizeChange(e.target.value)}
      >
        <option value="small">Small</option>
        <option value="normal">Normal</option>
        <option value="large">Large</option>
        <option value="huge">Huge</option>
      </select>

      <button onClick={onMathClick}>Math</button>
      <button onClick={onTableClick}>Insert Table</button>

      {tableActive && (
        <div className="table-dropdown">
          <button>Table ▾</button>
          <div className="table-dropdown-menu">
            <button onClick={onAddRowAbove}>Add Row Above</button>
            <button onClick={onAddRowBelow}>Add Row Below</button>
            <button onClick={onAddColLeft}>Add Column Left</button>
            <button onClick={onAddColRight}>Add Column Right</button>
            <button onClick={onDeleteRow}>Delete Row</button>
            <button onClick={onDeleteCol}>Delete Column</button>
            <button onClick={onDeleteTable} className="danger">
              Delete Table
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorToolbar;


// import React from "react";

// const EditorToolbar = ({
//   onBold,
//   onItalic,
//   onUnderline,
//   onTableClick,
//   onMathClick,
//   onMathSizeChange,
//   onClearFormatting,

//   /* TABLE PROPS */
//   tableActive,
//   onAddRowAbove,
//   onAddRowBelow,
//   onAddColLeft,
//   onAddColRight,
//   onDeleteRow,
//   onDeleteCol,
//   onDeleteTable
// }) => {
//   return (
//     <div className="editor-toolbar">
//       {/* Text formatting */}
//       <button className="toolbar-btn" onClick={onBold}><b>B</b></button>
//       <button className="toolbar-btn" onClick={onItalic}><i>I</i></button>
//       <button className="toolbar-btn" onClick={onUnderline}><u>U</u></button>

//       <div className="separator" />

//       {/* Math size selector */}
//       <select
//         className="toolbar-select"
//         onChange={(e) => onMathSizeChange(e.target.value)}
//         defaultValue="normal"
//       >
//         <option value="small">Math Small</option>
//         <option value="normal">Math Normal</option>
//         <option value="large">Math Large</option>
//         <option value="huge">Math Huge</option>
//       </select>

//       {/* Insert table */}
//       <button className="toolbar-btn" onClick={onTableClick}>
//         🗃 Table
//       </button>

//       {/* Insert math */}
//       <button className="toolbar-btn" onClick={onMathClick}>
//         ∑ Math
//       </button>

//       {/* Clear formatting */}
//       <button className="toolbar-btn" onClick={onClearFormatting}>
//         🧹 Clear
//       </button>

//       {/* ===== TABLE EDIT CONTROLS ===== */}
//       {tableActive && (
//         <>
//           <div className="separator" />

//           <button className="toolbar-btn" onClick={onAddRowAbove}>
//             ↑ Row
//           </button>
//           <button className="toolbar-btn" onClick={onAddRowBelow}>
//             ↓ Row
//           </button>

//           <button className="toolbar-btn" onClick={onAddColLeft}>
//             ← Col
//           </button>
//           <button className="toolbar-btn" onClick={onAddColRight}>
//             → Col
//           </button>

//           <button className="toolbar-btn" onClick={onDeleteRow}>
//             − Row
//           </button>
//           <button className="toolbar-btn" onClick={onDeleteCol}>
//             − Col
//           </button>

//           <button
//             className="toolbar-btn danger"
//             onClick={onDeleteTable}
//           >
//             🗑 Table
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default EditorToolbar;
