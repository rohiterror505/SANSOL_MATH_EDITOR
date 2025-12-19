import React, { useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

import EditorToolbar from "./EditorToolbar";
import TableSelector from "./TableSelector"; 
import * as TableUtils from "../../utils/tableHelpers"; 
import "../../styles/Editor.css";

const Editor = () => {
  const editorRef = useRef(null);
  const [showTablePicker, setShowTablePicker] = useState(false);
  const [mathSize, setMathSize] = useState("normal");
  
  // Context: Tracks if we are in a table or if table is selected
  const [ctx, setCtx] = useState(null);

  /* =========================================
     1. INSERT TABLE (DOM CONSTRUCTION)
     ========================================= */
  const insertTable = (rows, cols) => {
    // 1. Wrapper (Relative, holds everything)
    const wrapper = document.createElement("div");
    wrapper.className = "table-wrapper";
    wrapper.contentEditable = "false"; 

    // 2. Handle (Square Icon, Absolute)
    const handle = document.createElement("div");
    handle.className = "table-handle";
    handle.contentEditable = "false";
    // We use a cross-arrow icon here. You can use an SVG or FontAwesome.
    // Ensure FontAwesome is loaded in index.html
    handle.innerHTML = `<i class="fa-solid fa-arrows-up-down-left-right"></i>`;
    handle.title = "Click to Select Table";

    // 3. Table (Editable)
    const table = document.createElement("table");
    table.className = "custom-editor-table";
    table.contentEditable = "true";

    // 4. Cells
    for (let r = 0; r < rows; r++) {
      const tr = document.createElement("tr");
      for (let c = 0; c < cols; c++) {
        const cell = document.createElement(r === 0 ? "th" : "td");
        cell.innerHTML = "<br />";
        cell.style.border = "1px solid #cbd5e0"; // Inline persistence
        tr.appendChild(cell);
      }
      table.appendChild(tr);
    }

    // 5. Assemble
    wrapper.appendChild(handle);
    wrapper.appendChild(table);

    // 6. EVENT: HANDLE CLICK (Select Whole Table)
    handle.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      // A. Visual Highlight (CSS class)
      table.classList.add("table-selected");

      // B. DOM Selection (Select the TABLE node)
      const range = document.createRange();
      range.selectNode(table);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);

      // C. Update Toolbar Context
      updateContext();
    };

    // 7. EVENT: CLICK INSIDE TABLE (Remove 'Selected' state)
    table.onclick = () => {
      if (table.classList.contains("table-selected")) {
        table.classList.remove("table-selected");
        // We let the cursor fall naturally into the clicked cell
        updateContext();
      }
    };

    // 8. Insert into Editor
    insertNodeAtCursor(wrapper);

    // 9. Add Spacer (so user can click below)
    const p = document.createElement("p");
    p.innerHTML = "<br/>";
    insertNodeAtCursor(p);

    setShowTablePicker(false);
  };

  const insertNodeAtCursor = (node) => {
    editorRef.current.focus();
    const sel = window.getSelection();
    if (sel.rangeCount) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      range.insertNode(node);
      range.setStartAfter(node);
      sel.removeAllRanges();
      sel.addRange(range);
    } else {
      editorRef.current.appendChild(node);
    }
    updateContext();
  };

  /* =========================================
     2. CONTEXT & STATE
     ========================================= */
  const updateContext = () => {
    // Timeout allows DOM selection to settle before checking
    setTimeout(() => {
      const sel = window.getSelection();
      const newCtx = TableUtils.getTableContext(sel);
      setCtx(newCtx);

      // Safety: Remove blue highlight if we clicked completely away
      if (!newCtx) {
         document.querySelectorAll(".table-selected").forEach(t => t.classList.remove("table-selected"));
      } else if (newCtx.table && !newCtx.isWholeTable) {
         // If we are editing a cell, remove whole-table selection
         newCtx.table.classList.remove("table-selected");
      }
    }, 50);
  };

  const execCmd = (cmd) => {
    document.execCommand(cmd, false, null);
    editorRef.current.focus();
  };

  /* =========================================
     3. TOOLBAR ACTIONS
     ========================================= */
  const addRow = (after) => {
    if (!ctx) return;
    const { table, row } = ctx;
    const newRow = table.insertRow(after ? row.rowIndex + 1 : row.rowIndex);
    for (let i = 0; i < row.cells.length; i++) {
      const c = newRow.insertCell();
      c.innerHTML = "<br/>";
      c.style.border = "1px solid #cbd5e0";
    }
  };

  const addCol = (after) => {
    if (!ctx) return;
    const { table, cellIndex } = ctx;
    for (let i = 0; i < table.rows.length; i++) {
      const c = table.rows[i].insertCell(after ? cellIndex + 1 : cellIndex);
      c.innerHTML = "<br/>";
      c.style.border = "1px solid #cbd5e0";
    }
  };

  const deleteRow = () => { if(ctx?.row) ctx.row.remove(); updateContext(); };
  
  const deleteCol = () => {
    if (ctx?.table) {
       for(let i=0; i<ctx.table.rows.length; i++) {
         ctx.table.rows[i].cells[ctx.cellIndex]?.remove();
       }
    }
    updateContext();
  };

  const deleteTable = () => {
    if (ctx?.table) {
      // Must remove Wrapper to get rid of Handle too
      const wrapper = ctx.table.closest(".table-wrapper");
      if (wrapper) wrapper.remove();
      else ctx.table.remove();
      setCtx(null);
    }
  };

  const handleMath = () => {
    const latex = prompt("Enter LaTeX:", "E=mc^2");
    if (!latex) return;
    const span = document.createElement("span");
    span.className = "math-container";
    span.contentEditable = "false";
    span.dataset.latex = latex;
    katex.render(latex, span);
    span.onclick = () => {
       const n = prompt("Edit:", latex);
       if(n) { span.dataset.latex = n; katex.render(n, span); }
    };
    insertNodeAtCursor(span);
  };

  return (
    <div className="custom-editor-card">
      <EditorToolbar
        onBold={() => execCmd("bold")}
        onItalic={() => execCmd("italic")}
        onUnderline={() => execCmd("underline")}
        onClear={() => execCmd("removeFormat")}
        onMathClick={handleMath}
        mathSize={mathSize}
        onMathSizeChange={setMathSize}
        
        onTableClick={() => setShowTablePicker(!showTablePicker)}
        
        isTableActive={!!ctx}
        isWholeTableSelected={ctx?.isWholeTable}
        
        onAddRowAbove={() => addRow(false)}
        onAddRowBelow={() => addRow(true)}
        onAddColLeft={() => addCol(false)}
        onAddColRight={() => addCol(true)}
        onDeleteRow={deleteRow}
        onDeleteCol={deleteCol}
        onDeleteTable={deleteTable}
        
        onMergeRight={() => TableUtils.mergeCellsRight(ctx?.cell)}
        onMergeDown={() => TableUtils.mergeCellsDown(ctx?.cell, ctx?.table, ctx?.rowIndex, ctx?.cellIndex)}
        onSplitCell={() => TableUtils.splitCell(ctx?.cell)}
        onSortAsc={() => TableUtils.sortTable(ctx?.table, ctx?.cellIndex, true)}
        onSumFormula={() => { 
           const s = TableUtils.calculateSum(ctx?.table, ctx?.rowIndex, ctx?.cellIndex);
           if(ctx?.cell) ctx.cell.innerText = s;
        }}
        
        onAlignLeft={() => TableUtils.setCellAlignment(ctx?.cell, "left", ctx?.isWholeTable, ctx?.table)}
        onAlignCenter={() => TableUtils.setCellAlignment(ctx?.cell, "center", ctx?.isWholeTable, ctx?.table)}
        onAlignRight={() => TableUtils.setCellAlignment(ctx?.cell, "right", ctx?.isWholeTable, ctx?.table)}
        onBgColorChange={(v) => TableUtils.setCellBackground(ctx?.cell, v, ctx?.isWholeTable, ctx?.table)}
      />

      {showTablePicker && (
        <TableSelector 
          onInsert={insertTable} 
          onClose={() => setShowTablePicker(false)} 
        />
      )}

      <div
        ref={editorRef}
        className="editable-area"
        contentEditable
        suppressContentEditableWarning
        onClick={updateContext}
        onKeyUp={updateContext}
      />
    </div>
  );
};

export default Editor;