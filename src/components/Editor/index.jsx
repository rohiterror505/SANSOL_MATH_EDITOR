import React, { useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import EditorToolbar from "./EditorToolbar";
import TableSelector from "./TableSelector";

const Editor = () => {
  const editorRef = useRef(null);
  const [showTablePicker, setShowTablePicker] = useState(false);
  const [mathSize, setMathSize] = useState("normal");

  // submission states
  const [submittedContent, setSubmittedContent] = useState("");
  const [dbPayload, setDbPayload] = useState(null);

  /* ---------- helpers ---------- */

  const execCmd = (cmd, value = null) => {
    editorRef.current.focus();
    document.execCommand(cmd, false, value);
  };

  const insertElementAtCursor = (el) => {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;

    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(el);
    range.setStartAfter(el);
    range.collapse(true);

    sel.removeAllRanges();
    sel.addRange(range);
  };

  /* ---------- table ---------- */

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

  /* ---------- math ---------- */

  const renderMath = (el, latex, size) => {
    let sizedLatex = latex;

    if (size === "small") sizedLatex = `\\small{${latex}}`;
    if (size === "large") sizedLatex = `\\large{${latex}}`;
    if (size === "huge") sizedLatex = `\\Huge{${latex}}`;

    el.innerHTML = "";
    katex.render(sizedLatex, el, { throwOnError: false });
  };

  const editMath = (el) => {
    const newLatex = prompt("Edit LaTeX:", el.dataset.latex);
    if (!newLatex) return;

    el.dataset.latex = newLatex;
    renderMath(el, newLatex, el.dataset.size);
  };

  const insertMath = () => {
    const latex = prompt("Enter LaTeX (e.g. E=mc^2)");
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
    if (!sel || !sel.rangeCount) return;

    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(el);
    range.setStartAfter(el);
    range.collapse(true);

    sel.removeAllRanges();
    sel.addRange(range);
  };

  /* ---------- DATABASE EXTRACTION ---------- */

  const extractMathData = (html) => {
    const temp = document.createElement("div");
    temp.innerHTML = html;

    const mathNodes = temp.querySelectorAll(".math-container");

    return Array.from(mathNodes).map((node, index) => ({
      id: `math_${index + 1}`,
      latex: node.dataset.latex,
      size: node.dataset.size || "normal",
    }));
  };

  /* ---------- SUBMIT ---------- */

  const handleSubmit = () => {
    const html = editorRef.current.innerHTML;
    const math = extractMathData(html);

    const payload = {
      html_content: html,   // store as LONGTEXT
      equations: math,      // store as JSON
      created_at: new Date().toISOString(),
    };

    // Preview
    setSubmittedContent(html);
    setDbPayload(payload);

    // 👉 Send to backend here
    // fetch("/api/save-editor", { method: "POST", body: JSON.stringify(payload) })
  };

  return (
    <div className="custom-editor-card">
      <EditorToolbar
        onBold={() => execCmd("bold")}
        onItalic={() => execCmd("italic")}
        onUnderline={() => execCmd("underline")}
        onTableClick={() => setShowTablePicker((v) => !v)}
        onMathClick={insertMath}
        onMathSizeChange={setMathSize}
        onClearFormatting={() => execCmd("removeFormat")}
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
      />

      <button className="submit-btn" onClick={handleSubmit}>
        Submit
      </button>

      {/* OUTPUT PREVIEW */}
      {submittedContent && (
        <div className="editor-output">
          <h3>Rendered Output</h3>
          <div dangerouslySetInnerHTML={{ __html: submittedContent }} />
        </div>
      )}

      {/* DATABASE PAYLOAD PREVIEW */}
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


// import React, { useRef, useState } from "react";
// import katex from "katex";
// import "katex/dist/katex.min.css";
// import EditorToolbar from "./EditorToolbar";
// import TableSelector from "./TableSelector";

// const Editor = () => {
//   const editorRef = useRef(null);

//   const [showTablePicker, setShowTablePicker] = useState(false);
//   const [mathSize, setMathSize] = useState("normal");
//   const [activeTable, setActiveTable] = useState(null);

//   /* ---------- selection helpers ---------- */

//   const updateActiveTable = () => {
//     const sel = window.getSelection();
//     if (!sel || !sel.rangeCount) return;

//     const node = sel.anchorNode;
//     const table = node?.parentElement?.closest("table");

//     setActiveTable(table || null);
//   };

//   /* ---------- editor helpers ---------- */

//   const execCmd = (cmd, value = null) => {
//     editorRef.current.focus();
//     document.execCommand(cmd, false, value);
//   };

//   const insertAtCursor = (el) => {
//     const sel = window.getSelection();
//     if (!sel || !sel.rangeCount) return;

//     const range = sel.getRangeAt(0);
//     range.deleteContents();
//     range.insertNode(el);
//     range.setStartAfter(el);
//     range.collapse(true);

//     sel.removeAllRanges();
//     sel.addRange(range);
//   };

//   /* ---------- table ---------- */

//   const insertTable = (rows, cols) => {
//     const table = document.createElement("table");
//     table.className = "custom-editor-table";

//     for (let r = 0; r < rows; r++) {
//       const tr = document.createElement("tr");
//       for (let c = 0; c < cols; c++) {
//         const cell = document.createElement(r === 0 ? "th" : "td");
//         cell.innerHTML = "<br />";
//         tr.appendChild(cell);
//       }
//       table.appendChild(tr);
//     }

//     editorRef.current.focus();
//     insertAtCursor(table);

//     const p = document.createElement("p");
//     p.innerHTML = "<br />";
//     table.after(p);

//     setShowTablePicker(false);
//   };

//   const getCurrentCell = () => {
//     const sel = window.getSelection();
//     return sel?.anchorNode?.closest("td, th");
//   };

//   const addRow = (after = true) => {
//     const cell = getCurrentCell();
//     if (!cell) return;

//     const row = cell.parentElement;
//     const newRow = row.cloneNode(true);

//     newRow.querySelectorAll("td, th").forEach(c => (c.innerHTML = "<br />"));

//     after ? row.after(newRow) : row.before(newRow);
//   };

//   const addColumn = (after = true) => {
//     const cell = getCurrentCell();
//     if (!cell) return;

//     const table = cell.closest("table");
//     const colIndex = [...cell.parentElement.children].indexOf(cell);

//     [...table.rows].forEach(row => {
//       const newCell = document.createElement(
//         row.cells[0].tagName === "TH" ? "th" : "td"
//       );
//       newCell.innerHTML = "<br />";

//       after
//         ? row.cells[colIndex].after(newCell)
//         : row.cells[colIndex].before(newCell);
//     });
//   };

//   const deleteRow = () => {
//     const cell = getCurrentCell();
//     if (cell) cell.parentElement.remove();
//   };

//   const deleteColumn = () => {
//     const cell = getCurrentCell();
//     if (!cell) return;

//     const table = cell.closest("table");
//     const colIndex = [...cell.parentElement.children].indexOf(cell);

//     [...table.rows].forEach(row => row.cells[colIndex]?.remove());
//   };

//   const deleteTable = () => {
//     activeTable?.remove();
//     setActiveTable(null);
//   };

//   /* ---------- math ---------- */

//   const renderMath = (el, latex, size) => {
//     let sizedLatex = latex;

//     if (size === "small") sizedLatex = `\\small{${latex}}`;
//     if (size === "large") sizedLatex = `\\large{${latex}}`;
//     if (size === "huge") sizedLatex = `\\Huge{${latex}}`;

//     el.innerHTML = "";
//     katex.render(sizedLatex, el, { throwOnError: false });
//   };

//   const editMath = (el) => {
//     const newLatex = prompt("Edit LaTeX:", el.dataset.latex);
//     if (!newLatex) return;

//     el.dataset.latex = newLatex;
//     renderMath(el, newLatex, el.dataset.size);
//   };

//   const insertMath = () => {
//     const latex = prompt("Enter LaTeX (e.g. E=mc^2)");
//     if (!latex) return;

//     const span = document.createElement("span");
//     span.className = "math-container";
//     span.contentEditable = "false";

//     span.dataset.latex = latex;
//     span.dataset.size = mathSize;

//     renderMath(span, latex, mathSize);
//     span.addEventListener("click", () => editMath(span));

//     insertAtCursor(span);
//     insertAtCursor(document.createTextNode("\u00A0"));
//   };

//   /* ---------- render ---------- */

//   return (
//     <div className="custom-editor-card">
//       <EditorToolbar
//         onBold={() => execCmd("bold")}
//         onItalic={() => execCmd("italic")}
//         onUnderline={() => execCmd("underline")}
//         onTableClick={() => setShowTablePicker(v => !v)}
//         onMathClick={insertMath}
//         onMathSizeChange={setMathSize}
//         onClearFormatting={() => execCmd("removeFormat")}

//         tableActive={!!activeTable}
//         onAddRowAbove={() => addRow(false)}
//         onAddRowBelow={() => addRow(true)}
//         onAddColLeft={() => addColumn(false)}
//         onAddColRight={() => addColumn(true)}
//         onDeleteRow={deleteRow}
//         onDeleteCol={deleteColumn}
//         onDeleteTable={deleteTable}
//       />

//       {showTablePicker && (
//         <TableSelector
//           onInsert={insertTable}
//           onClose={() => setShowTablePicker(false)}
//         />
//       )}

//       <div
//         ref={editorRef}
//         className="editable-area"
//         contentEditable
//         suppressContentEditableWarning
//         onClick={updateActiveTable}
//         onKeyUp={updateActiveTable}
//       />
//     </div>
//   );
// };

// export default Editor;
