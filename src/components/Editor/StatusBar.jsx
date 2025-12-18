// import React from "react";

// const StatusBar = ({ content, onSave, onClear }) => {
//   const getWordCount = () => {
//     const text = content.replace(/<[^>]*>/g, '');
//     return text.trim().split(/\s+/).filter(word => word.length > 0).length;
//   };

//   const getCharacterCount = () => {
//     return content.replace(/<[^>]*>/g, '').length;
//   };

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(content)
//       .then(() => alert("Content copied to clipboard!"))
//       .catch(err => console.error("Failed to copy:", err));
//   };

//   const exportAsHTML = () => {
//     const html = `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Exported Content</title>
//     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
//     <style>
//         body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
//         .math-equation { margin: 20px 0; padding: 15px; background: #f5f5f5; border-radius: 4px; }
//         .editor-table { border-collapse: collapse; width: 100%; margin: 20px 0; }
//         .editor-table th, .editor-table td { border: 1px solid #ddd; padding: 8px; }
//         .editor-table th { background-color: #f2f2f2; }
//     </style>
// </head>
// <body>
//     ${content}
// </body>
// </html>`;

//     const blob = new Blob([html], { type: "text/html" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "exported-content.html";
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="status-bar">
//       <div className="status-info">
//         <div className="stat">
//           <span className="stat-label">Words:</span>
//           <span className="stat-value">{getWordCount()}</span>
//         </div>
//         <div className="stat">
//           <span className="stat-label">Characters:</span>
//           <span className="stat-value">{getCharacterCount()}</span>
//         </div>
//         <div className="stat">
//           <span className="stat-label">Tables:</span>
//           <span className="stat-value">
//             {(content.match(/<table/g) || []).length}
//           </span>
//         </div>
//         <div className="stat">
//           <span className="stat-label">Equations:</span>
//           <span className="stat-value">
//             {(content.match(/class="math-equation"/g) || []).length}
//           </span>
//         </div>
//       </div>

//       <div className="status-actions">
//         <button className="action-btn save-btn" onClick={onSave} title="Save Content">
//           💾 Save
//         </button>
//         <button className="action-btn clear-btn" onClick={onClear} title="Clear All">
//           🗑 Clear
//         </button>
//         <button className="action-btn copy-btn" onClick={copyToClipboard} title="Copy HTML">
//           📋 Copy
//         </button>
//         <button className="action-btn export-btn" onClick={exportAsHTML} title="Export as HTML">
//           📤 Export
//         </button>
//         <button className="action-btn print-btn" onClick={() => window.print()} title="Print">
//           🖨 Print
//         </button>
//       </div>
//     </div>
//   );
// };

// export default StatusBar;