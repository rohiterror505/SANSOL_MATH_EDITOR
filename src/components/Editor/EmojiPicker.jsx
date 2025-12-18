// import React from "react";

// const EmojiPicker = ({ onInsert, onClose }) => {
//   const emojiCategories = {
//     "Smileys": ["😀", "😂", "😊", "😍", "🤔", "😎", "🥳", "😴", "😢", "😡"],
//     "Math": ["➕", "➖", "✖️", "➗", "∞", "≠", "≈", "≤", "≥", "√", "π", "∑", "∫", "∆"],
//     "Greek": ["α", "β", "γ", "δ", "ε", "θ", "λ", "μ", "σ", "ω"],
//     "Symbols": ["⭐", "🔥", "💡", "📚", "✏️", "🔢", "📊", "🎯", "✅", "❌"],
//     "Objects": ["🖥️", "📱", "📷", "🎨", "🔬", "⚙️", "🔧", "📐", "🧮"],
//   };

//   return (
//     <div className="emoji-picker-container">
//       <div className="emoji-picker">
//         <div className="emoji-header">
//           <h4>Insert Emoji</h4>
//           <button className="close-btn" onClick={onClose}>×</button>
//         </div>

//         <div className="emoji-categories">
//           {Object.entries(emojiCategories).map(([category, emojis]) => (
//             <div key={category} className="emoji-category">
//               <h5>{category}</h5>
//               <div className="emoji-grid">
//                 {emojis.map((emoji, index) => (
//                   <button
//                     key={`${category}-${index}`}
//                     className="emoji-btn"
//                     onClick={() => onInsert(emoji)}
//                     title={`Insert ${emoji}`}
//                   >
//                     {emoji}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="emoji-search">
//           <input
//             type="text"
//             placeholder="Search emojis..."
//             className="emoji-search-input"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmojiPicker;