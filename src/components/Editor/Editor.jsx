// import React, { useRef, useState, useEffect } from "react";
// import katex from "katex";
// import "katex/dist/katex.min.css";

// import EditorToolbar from "./EditorToolbar";
// import TableSelector from "./TableSelector";
// import MathModal from "./MathModal";
// import "./editor.css";

// const Editor = () => {
//   const editorRef = useRef(null);
//   const [showTablePicker, setShowTablePicker] = useState(false);
//   const [mathModal, setMathModal] = useState(null);
//   const [mathSize, setMathSize] = useState("normal");

//   /* ---------- helpers ---------- */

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

//     insertAtCursor(table);

//     const p = document.createElement("p");
//     p.innerHTML = "<br />";
//     table.after(p);
//     insertAtCursor(p);

//     setShowTablePicker(false);
//   };

//   /* ---------- table utils ---------- */

//   const addRow = (table) => {
//     const tr = table.insertRow();
//     const cols = table.rows[0].cells.length;
//     for (let i = 0; i < cols; i++) tr.insertCell().innerHTML = "<br />";
//   };

//   const addCol = (table) => {
//     for (const row of table.rows) {
//       row.insertCell().innerHTML = "<br />";
//     }
//   };

//   /* ---------- math ---------- */

//   const renderMath = (el, latex, size) => {
//     let l = latex;
//     if (size === "small") l = `\\small{${latex}}`;
//     if (size === "large") l = `\\large{${latex}}`;
//     if (size === "huge") l = `\\Huge{${latex}}`;

//     el.innerHTML = "";
//     katex.render(l, el, { throwOnError: false });
//   };

//   const openMathEditor = (el) => {
//     setMathModal({
//       el,
//       latex: el.dataset.latex,
//       size: el.dataset.size,
//     });
//   };

//   const saveMath = (latex, size) => {
//     const el = mathModal.el;
//     el.dataset.latex = latex;
//     el.dataset.size = size;
//     renderMath(el, latex, size);
//     setMathModal(null);
//   };

//   const insertMath = () => {
//     setMathModal({ el: null, latex: "", size: mathSize });
//   };

//   /* ---------- effects ---------- */

//   useEffect(() => {
//     editorRef.current?.addEventListener("click", (e) => {
//       const el = e.target.closest(".math-container");
//       if (el) openMathEditor(el);

//       const table = e.target.closest("table");
//       if (table) {
//         table.oncontextmenu = (ev) => {
//           ev.preventDefault();
//           addRow(table);
//         };
//       }
//     });
//   }, []);

//   /* ---------- export ---------- */

//   const exportHTML = () => {
//     console.log(editorRef.current.innerHTML);
//     alert("HTML exported to console");
//   };

//   const exportJSON = () => {
//     const blocks = [...editorRef.current.childNodes].map((n) => ({
//       type: n.nodeName,
//       content: n.innerHTML,
//     }));
//     console.log(JSON.stringify(blocks, null, 2));
//     alert("JSON exported to console");
//   };

//   /* ---------- JSX ---------- */

//   return (
//     <div className="custom-editor-card">
//       <EditorToolbar
//         onBold={() => execCmd("bold")}
//         onItalic={() => execCmd("italic")}
//         onUnderline={() => execCmd("underline")}
//         onUndo={() => execCmd("undo")}
//         onRedo={() => execCmd("redo")}
//         onTableClick={() => setShowTablePicker(true)}
//         onMathClick={insertMath}
//         onClearFormatting={() => execCmd("removeFormat")}
//         onExportHTML={exportHTML}
//         onExportJSON={exportJSON}
//       />

//       {showTablePicker && (
//         <TableSelector onInsert={insertTable} onClose={() => setShowTablePicker(false)} />
//       )}

//       <div
//         ref={editorRef}
//         className="editable-area"
//         contentEditable
//         suppressContentEditableWarning
//       />

//       {mathModal && (
//         <MathModal
//           latex={mathModal.latex}
//           size={mathModal.size}
//           onSave={saveMath}
//           onClose={() => setMathModal(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default Editor;
