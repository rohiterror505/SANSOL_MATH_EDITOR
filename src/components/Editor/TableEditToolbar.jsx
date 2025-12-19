import React from "react";

const TableEditToolbar = ({
  position,
  onAddRowAbove,
  onAddRowBelow,
  onAddColLeft,
  onAddColRight,
  onDeleteRow,
  onDeleteCol,
  onDeleteTable,
  onMergeRight,
  onMergeDown,
  onSplitCell,
  onBgColor,
  onAlign
}) => {
  if (!position) return null;

  return (
    <div
      className="table-edit-toolbar bg-white shadow-lg border rounded p-2"
      style={{
        position: "absolute",
        top: `${position.top}px`,
        left: `${position.left}px`,
        zIndex: 999999,
        display: "flex",
        alignItems: "center",
        gap: "6px",
        borderRadius: "8px",
        flexWrap:"wrap"
      }}
    >
      <button className="btn btn-sm btn-outline-primary" onClick={onAddRowAbove}>
        Row ↑
      </button>
      <button className="btn btn-sm btn-outline-primary" onClick={onAddRowBelow}>
        Row ↓
      </button>

      <button className="btn btn-sm btn-outline-primary" onClick={onAddColLeft}>
        Col ←
      </button>
      <button className="btn btn-sm btn-outline-primary" onClick={onAddColRight}>
        Col →
      </button>

      <button className="btn btn-sm btn-outline-danger" onClick={onDeleteRow}>
        🗑 Row
      </button>
      <button className="btn btn-sm btn-outline-danger" onClick={onDeleteCol}>
        🗑 Col
      </button>
      <button className="btn btn-sm btn-danger" onClick={onDeleteTable}>
        Delete Table
      </button>

      <div style={{ width: "1px", height: "28px", background: "#ccc" }} />

      <button className="btn btn-sm btn-outline-secondary" onClick={onMergeRight}>
        Merge →
      </button>
      <button className="btn btn-sm btn-outline-secondary" onClick={onMergeDown}>
        Merge ↓
      </button>
      <button className="btn btn-sm btn-outline-secondary" onClick={onSplitCell}>
        Split
      </button>

      <div style={{ width: "1px", height: "28px", background: "#ccc" }} />

      <input
        type="color"
        className="form-control form-control-color"
        style={{ width: "32px" }}
        onChange={(e) => onBgColor(e.target.value)}
      />

      <button className="btn btn-sm btn-outline-dark" onClick={() => onAlign("left")}>
        ⇤
      </button>
      <button className="btn btn-sm btn-outline-dark" onClick={() => onAlign("center")}>
        ⦿
      </button>
      <button className="btn btn-sm btn-outline-dark" onClick={() => onAlign("right")}>
        ⇥
      </button>
    </div>
  );
};

export default TableEditToolbar;
