import React, { useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import EditorToolbar from "./EditorToolbar";
import TableSelector from "./TableSelector";
import * as TableHelpers from "../../utils/tableHelpers.js";
import TableEditToolbar from "./TableEditToolbar";
import "bootstrap/dist/css/bootstrap.min.css";

const Editor = () => {
  const editorRef = useRef(null);
  const [showTablePicker, setShowTablePicker] = useState(false);
  const [mathSize, setMathSize] = useState("normal");

  const [submittedContent, setSubmittedContent] = useState("");
  const [dbPayload, setDbPayload] = useState(null);

  const [tableToolbarPos, setTableToolbarPos] = useState(null);
  const [showTableToolbar, setShowTableToolbar] = useState(false);
  const [activeContext, setActiveContext] = useState(null);

  /* ---------- BASIC COMMANDS ---------- */
  const execCmd = (cmd, value = null) => {
    editorRef.current.focus();
    document.execCommand(cmd, false, value);
  };

  const insertElementAtCursor = (el) => {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;

    const r = sel.getRangeAt(0);
    r.deleteContents();
    r.insertNode(el);
    r.setStartAfter(el);
    r.collapse(true);

    sel.removeAllRanges();
    sel.addRange(r);
  };

  /* ---------- TABLE INSERT ---------- */
  const insertTable = (rows, cols) => {
    const table = document.createElement("table");
    table.className = "custom-editor-table";

    for (let r = 0; r < rows; r++) {
      const tr = document.createElement("tr");
      for (let c = 0; c < cols; c++) {
        const cell = document.createElement(r === 0 ? "th" : "td");
        cell.innerHTML = "<br />";
        tr.appendChild(cell);
      }
      table.appendChild(tr);
    }

    editorRef.current.focus();
    insertElementAtCursor(table);

    const p = document.createElement("p");
    p.innerHTML = "<br />";
    table.after(p);

    setShowTablePicker(false);
  };

  /* ---------- MATH ---------- */
  const renderMath = (el, latex, size) => {
    let L = latex;
    if (size === "small") L = `\\small{${latex}}`;
    if (size === "large") L = `\\large{${latex}}`;
    if (size === "huge") L = `\\Huge{${latex}}`;

    el.innerHTML = "";
    katex.render(L, el, { throwOnError: false });
  };

  const editMath = (el) => {
    const newLatex = prompt("Edit LaTeX:", el.dataset.latex);
    if (!newLatex) return;

    el.dataset.latex = newLatex;
    renderMath(el, newLatex, el.dataset.size);
  };

  const insertMath = () => {
    const latex = prompt("Enter LaTeX (E=mc^2)");
    if (!latex) return;

    const span = document.createElement("span");
    span.className = "math-container";
    span.contentEditable = "false";
    span.dataset.latex = latex;
    span.dataset.size = mathSize;

    renderMath(span, latex, mathSize);
    span.addEventListener("click", () => editMath(span));

    insertAtCursor(span);
    insertAtCursor(document.createTextNode("\u00A0"));
  };

  const insertAtCursor = (el) => {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;

    const r = sel.getRangeAt(0);
    r.deleteContents();
    r.insertNode(el);
    r.setStartAfter(el);
    r.collapse(true);

    sel.removeAllRanges();
    sel.addRange(r);
  };

  /* ---------- PREPARE DB PAYLOAD ---------- */
  const extractMathData = (html) => {
    const temp = document.createElement("div");
    temp.innerHTML = html;

    return [...temp.querySelectorAll(".math-container")].map((node, i) => ({
      id: `math_${i + 1}`,
      latex: node.dataset.latex,
      size: node.dataset.size || "normal",
    }));
  };

  const handleSubmit = () => {
    const html = editorRef.current.innerHTML;
    const math = extractMathData(html);

    setSubmittedContent(html);
    setDbPayload({
      html_content: html,
      equations: math,
      created_at: new Date().toISOString(),
    });
  };

  /* ---------- EDITOR EVENTS ---------- */
  const handleEditorEvent = () => {
    const sel = window.getSelection();
    const ctx = TableHelpers.getTableContext(sel);
    setActiveContext(ctx);

    if (!ctx?.table) {
      TableHelpers.removeTableEditIcon();
      setShowTableToolbar(false);
      setTableToolbarPos(null);
      return;
    }

    const iconEl = TableHelpers.addTableEditIcon(ctx.table, (iconNode) => {
      setShowTableToolbar(true);

      const rect = iconNode.getBoundingClientRect();

      setTableToolbarPos({
        top: rect.bottom + 6,
        left: rect.left + rect.width / 2,
      });
    });
  };

  /* ---------- RENDER ---------- */

  return (
    <div className="custom-editor-card">

      <EditorToolbar
        onBold={() => execCmd("bold")}
        onItalic={() => execCmd("italic")}
        onUnderline={() => execCmd("underline")}
        onTableClick={() => setShowTablePicker((v) => !v)}
        onMathClick={insertMath}
        mathSize={mathSize}
        onMathSizeChange={setMathSize}
        onClear={() => execCmd("removeFormat")}
        isTableActive={!!activeContext?.table}
        isWholeTableSelected={activeContext?.isWholeTable || false}
        onAddRowAbove={() => {
          if (!activeContext?.row) return;
          const row = activeContext.row;
          const newRow = row.cloneNode(true);
          newRow.querySelectorAll("td,th").forEach((c) => (c.innerHTML = "<br/>"));
          row.before(newRow);
          handleEditorEvent();
        }}
        onAddRowBelow={() => {
          if (!activeContext?.row) return;
          const row = activeContext.row;
          const newRow = row.cloneNode(true);
          newRow.querySelectorAll("td,th").forEach((c) => (c.innerHTML = "<br/>"));
          row.after(newRow);
          handleEditorEvent();
        }}
        onAddColLeft={() => {
          if (!activeContext?.table) return;
          const { table, cellIndex } = activeContext;
          [...table.rows].forEach((row) => {
            const c = document.createElement(row.cells[0].tagName);
            c.innerHTML = "<br/>";
            row.insertBefore(c, row.cells[cellIndex]);
          });
          handleEditorEvent();
        }}
        onAddColRight={() => {
          if (!activeContext?.table) return;
          const { table, cellIndex } = activeContext;
          [...table.rows].forEach((row) => {
            const c = document.createElement(row.cells[0].tagName);
            c.innerHTML = "<br/>";
            row.cells[cellIndex].after(c);
          });
          handleEditorEvent();
        }}
        onDeleteRow={() => {
          if (activeContext?.row) {
            activeContext.row.remove();
            handleEditorEvent();
          }
        }}
        onDeleteCol={() => {
          if (!activeContext?.table) return;
          const { table, cellIndex } = activeContext;
          [...table.rows].forEach((row) => row.cells[cellIndex]?.remove());
          handleEditorEvent();
        }}
        onDeleteTable={() => {
          if (activeContext?.table) {
            activeContext.table.remove();
            setActiveContext(null);
            handleEditorEvent();
          }
        }}
        onMergeRight={() => {
          if (activeContext?.cell) {
            TableHelpers.mergeCellsRight(activeContext.cell);
            handleEditorEvent();
          }
        }}
        onMergeDown={() => {
          if (activeContext?.cell && activeContext?.table) {
            TableHelpers.mergeCellsDown(
              activeContext.cell,
              activeContext.table,
              activeContext.rowIndex,
              activeContext.cellIndex
            );
            handleEditorEvent();
          }
        }}
        onSplitCell={() => {
          if (activeContext?.cell) {
            TableHelpers.splitCell(activeContext.cell);
            handleEditorEvent();
          }
        }}
        onSortAsc={() => {
          if (activeContext?.table) {
            TableHelpers.sortTable(activeContext.table, activeContext.cellIndex, true);
            handleEditorEvent();
          }
        }}
        onSumFormula={() => {
          if (activeContext?.table && activeContext?.cell) {
            const sum = TableHelpers.calculateSum(
              activeContext.table,
              activeContext.rowIndex,
              activeContext.cellIndex
            );
            activeContext.cell.innerText = sum;
            handleEditorEvent();
          }
        }}
        onAlignLeft={() => {
          if (activeContext?.cell) {
            TableHelpers.setCellAlignment(
              activeContext.cell,
              "left",
              activeContext.isWholeTable,
              activeContext.table
            );
          }
        }}
        onAlignCenter={() => {
          if (activeContext?.cell) {
            TableHelpers.setCellAlignment(
              activeContext.cell,
              "center",
              activeContext.isWholeTable,
              activeContext.table
            );
          }
        }}
        onAlignRight={() => {
          if (activeContext?.cell) {
            TableHelpers.setCellAlignment(
              activeContext.cell,
              "right",
              activeContext.isWholeTable,
              activeContext.table
            );
          }
        }}
        onBgColorChange={(color) => {
          if (activeContext?.cell) {
            TableHelpers.setCellBackground(
              activeContext.cell,
              color,
              activeContext.isWholeTable,
              activeContext.table
            );
          }
        }}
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
        onClick={handleEditorEvent}
        onKeyUp={handleEditorEvent}
      />

      {showTableToolbar && activeContext?.table && (
        <TableEditToolbar
          position={tableToolbarPos}

          onAddRowAbove={() => {
            const row = activeContext.row;
            const newRow = row.cloneNode(true);
            newRow.querySelectorAll("td,th").forEach((c) => (c.innerHTML = "<br/>"));
            row.before(newRow);
          }}

          onAddRowBelow={() => {
            const row = activeContext.row;
            const newRow = row.cloneNode(true);
            newRow.querySelectorAll("td,th").forEach((c) => (c.innerHTML = "<br/>"));
            row.after(newRow);
          }}

          onAddColLeft={() => {
            const { table, cellIndex } = activeContext;
            [...table.rows].forEach((row) => {
              const c = document.createElement(row.cells[0].tagName);
              c.innerHTML = "<br/>";
              row.insertBefore(c, row.cells[cellIndex]);
            });
          }}

          onAddColRight={() => {
            const { table, cellIndex } = activeContext;
            [...table.rows].forEach((row) => {
              const c = document.createElement(row.cells[0].tagName);
              c.innerHTML = "<br/>";
              row.cells[cellIndex].after(c);
            });
          }}

          onDeleteRow={() => activeContext.row?.remove()}
          onDeleteCol={() => {
            const { table, cellIndex } = activeContext;
            [...table.rows].forEach((row) =>
              row.cells[cellIndex]?.remove()
            );
          }}
          onDeleteTable={() => activeContext.table?.remove()}
          onMergeRight={() => TableHelpers.mergeCellsRight(activeContext.cell)}
          onMergeDown={() =>
            TableHelpers.mergeCellsDown(
              activeContext.cell,
              activeContext.table,
              activeContext.rowIndex,
              activeContext.cellIndex
            )
          }
          onSplitCell={() => TableHelpers.splitCell(activeContext.cell)}

          onBgColor={(c) =>
            TableHelpers.setCellBackground(
              activeContext.cell,
              c,
              activeContext.isWholeTable,
              activeContext.table
            )
          }

          onAlign={(a) =>
            TableHelpers.setCellAlignment(
              activeContext.cell,
              a,
              activeContext.isWholeTable,
              activeContext.table
            )
          }
        />
      )}

      <button className="submit-btn" onClick={handleSubmit}>
        Submit
      </button>

      {submittedContent && (
        <div className="editor-output">
          <h3>Rendered Output</h3>
          <div dangerouslySetInnerHTML={{ __html: submittedContent }} />
        </div>
      )}

      {dbPayload && (
        <div className="db-output">
          <h3>Database Payload</h3>
          <pre>{JSON.stringify(dbPayload, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default Editor;
