import React, { useState, useEffect } from "react";
import "../../styles/Editor.css";

const EditorToolbar = ({
  // Basics
  onBold, onItalic, onUnderline, onClear,
  onMathClick, mathSize, onMathSizeChange,
  onTableClick,
  
  // Table Props
  isTableActive,
  isWholeTableSelected,
  
  // Table Actions
  onAddRowAbove, onAddRowBelow,
  onAddColLeft, onAddColRight,
  onDeleteRow, onDeleteCol, onDeleteTable,
  onMergeRight, onMergeDown, onSplitCell,
  onSortAsc, onSumFormula,
  onAlignLeft, onAlignCenter, onAlignRight,
  onBgColorChange
}) => {
  
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    if (isTableActive) setActiveTab("layout");
    else setActiveTab("home");
  }, [isTableActive]);

  return (
    <div className="editor-toolbar">
      
      {/* TABS */}
      {isTableActive && (
        <div style={{ width: "100%", display: "flex", gap: "10px", marginBottom: "8px", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
           <button className={`toolbar-btn ${activeTab==='home'?'active':''}`} onClick={()=>setActiveTab('home')} style={{width:'auto', padding:'0 10px'}}>Home</button>
           <button className={`toolbar-btn ${activeTab==='layout'?'active':''}`} onClick={()=>setActiveTab('layout')} style={{width:'auto', padding:'0 10px'}}>Layout</button>
           <button className={`toolbar-btn ${activeTab==='design'?'active':''}`} onClick={()=>setActiveTab('design')} style={{width:'auto', padding:'0 10px'}}>Design</button>
           {isWholeTableSelected && <span style={{marginLeft:'auto', fontSize:'12px', color:'#2563eb', fontWeight:'bold'}}>Table Selected</span>}
        </div>
      )}

      {/* HOME */}
      {activeTab === "home" && (
        <>
          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={onBold}><i className="fa-solid fa-bold"></i></button>
            <button className="toolbar-btn" onClick={onItalic}><i className="fa-solid fa-italic"></i></button>
            <button className="toolbar-btn" onClick={onUnderline}><i className="fa-solid fa-underline"></i></button>
            <button className="toolbar-btn" onClick={onClear}><i className="fa-solid fa-eraser"></i></button>
          </div>
          <div className="toolbar-group">
            <select className="toolbar-select" value={mathSize} onChange={(e) => onMathSizeChange(e.target.value)}>
              <option value="normal">Normal</option>
              <option value="large">Large</option>
            </select>
            <button className="toolbar-btn" onClick={onMathClick}><i className="fa-solid fa-square-root-variable"></i></button>
          </div>
          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={onTableClick}><i className="fa-solid fa-table"></i></button>
          </div>
        </>
      )}

      {/* LAYOUT */}
      {activeTab === "layout" && isTableActive && (
        <>
          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={onAddRowAbove} title="Row Above"><i className="fa-solid fa-arrow-up"></i></button>
            <button className="toolbar-btn" onClick={onAddRowBelow} title="Row Below"><i className="fa-solid fa-arrow-down"></i></button>
            <button className="toolbar-btn" onClick={onAddColLeft} title="Col Left"><i className="fa-solid fa-arrow-left"></i></button>
            <button className="toolbar-btn" onClick={onAddColRight} title="Col Right"><i className="fa-solid fa-arrow-right"></i></button>
          </div>
          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={onMergeRight} title="Merge Right"><i className="fa-solid fa-table-cells-large"></i></button>
            <button className="toolbar-btn" onClick={onMergeDown} title="Merge Down"><i className="fa-solid fa-table-cells"></i></button>
            <button className="toolbar-btn" onClick={onSplitCell} title="Split"><i className="fa-solid fa-table-columns"></i></button>
          </div>
          <div className="toolbar-group">
             <button className="toolbar-btn" onClick={onSortAsc} title="Sort"><i className="fa-solid fa-arrow-down-a-z"></i></button>
             <button className="toolbar-btn" onClick={onSumFormula} title="AutoSum"><i className="fa-solid fa-sigma"></i></button>
          </div>
          <div className="toolbar-group">
            <button className="toolbar-btn danger" onClick={onDeleteRow} title="Delete Row">R</button>
            <button className="toolbar-btn danger" onClick={onDeleteCol} title="Delete Col">C</button>
            <button className="toolbar-btn danger" onClick={onDeleteTable} title="Delete Table">T</button>
          </div>
        </>
      )}

      {/* DESIGN */}
      {activeTab === "design" && isTableActive && (
        <>
           <div className="toolbar-group">
            <button className="toolbar-btn" onClick={onAlignLeft}><i className="fa-solid fa-align-left"></i></button>
            <button className="toolbar-btn" onClick={onAlignCenter}><i className="fa-solid fa-align-center"></i></button>
            <button className="toolbar-btn" onClick={onAlignRight}><i className="fa-solid fa-align-right"></i></button>
          </div>
          <div className="toolbar-group">
             <input type="color" className="toolbar-color" onChange={(e) => onBgColorChange(e.target.value)} />
          </div>
        </>
      )}
    </div>
  );
};

export default EditorToolbar;