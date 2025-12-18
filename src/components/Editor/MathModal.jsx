// import React, { useState } from "react";
// import katex from "katex";

// const MathModal = ({ onInsert, onClose }) => {
//   const [latex, setLatex] = useState("");
//   const [isInline, setIsInline] = useState(false);

//   const latexExamples = [
//     { label: "Quadratic Formula", value: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
//     { label: "Pythagorean Theorem", value: "a^2 + b^2 = c^2" },
//     { label: "Euler's Identity", value: "e^{i\\pi} + 1 = 0" },
//     { label: "Summation", value: "\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}" },
//     { label: "Integral", value: "\\int_{0}^{\\infty} e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}" },
//     { label: "Fraction", value: "\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}" },
//   ];

//   const renderPreview = () => {
//     if (!latex.trim()) return null;
    
//     try {
//       return katex.renderToString(latex, {
//         throwOnError: false,
//         displayMode: !isInline
//       });
//     } catch (err) {
//       console.error("KaTeX rendering error:", err);
//       return <span className="error">Invalid LaTeX syntax</span>;
//     }
//   };

//   const handleExampleClick = (example) => {
//     setLatex(example.value);
//   };

//   const handleInsert = () => {
//     if (latex.trim()) {
//       onInsert(latex);
//       onClose();
//     }
//   };

//   return (
//     <div className="modal-overlay" onClick={onClose}>
//       <div className="modal-content math-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="modal-header">
//           <h3>Insert Math Equation</h3>
//           <button className="close-btn" onClick={onClose}>×</button>
//         </div>

//         <div className="math-options">
//           <label className="toggle-switch">
//             <input
//               type="checkbox"
//               checked={isInline}
//               onChange={(e) => setIsInline(e.target.checked)}
//             />
//             <span className="toggle-label">Inline Equation</span>
//           </label>
//         </div>

//         <div className="latex-input-group">
//           <label>LaTeX Equation:</label>
//           <textarea
//             className="latex-input"
//             value={latex}
//             onChange={(e) => setLatex(e.target.value)}
//             placeholder="Enter LaTeX equation..."
//             rows={4}
//           />
//         </div>

//         {latex && (
//           <div className="preview-section">
//             <label>Preview:</label>
//             <div 
//               className="latex-preview"
//               dangerouslySetInnerHTML={{ __html: renderPreview() }}
//             />
//           </div>
//         )}

//         <div className="examples-section">
//           <h4>Common Equations:</h4>
//           <div className="examples-grid">
//             {latexExamples.map((example, index) => (
//               <button
//                 key={index}
//                 className="example-btn"
//                 onClick={() => handleExampleClick(example)}
//                 title={example.label}
//               >
//                 {example.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="latex-hint">
//           <p>
//             <strong>Tip:</strong> Use <code>\frac</code> for fractions, 
//             <code>^{}</code> for superscript, <code>_{}</code> for subscript
//           </p>
//         </div>

//         <div className="modal-actions">
//           <button className="btn btn-primary" onClick={handleInsert} disabled={!latex.trim()}>
//             Insert Equation
//           </button>
//           <button className="btn btn-secondary" onClick={onClose}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MathModal;



import React from "react";
const MathModal = ({ latex, size, onSave, onClose }) => {
  const [value, setValue] = React.useState(latex);
  const [s, setS] = React.useState(size);

  return (
    <div className="math-modal">
      <textarea value={value} onChange={(e) => setValue(e.target.value)} />
      <select value={s} onChange={(e) => setS(e.target.value)}>
        <option value="small">Small</option>
        <option value="normal">Normal</option>
        <option value="large">Large</option>
        <option value="huge">Huge</option>
      </select>
      <button onClick={() => onSave(value, s)}>Save</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default MathModal;
