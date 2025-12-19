/* ------------------------------------------------------
   TABLE CONTEXT DETECTION
------------------------------------------------------ */

export const getTableContext = (selection) => {
  if (!selection || !selection.rangeCount) return null;

  const anchor = selection.anchorNode;
  const cell = anchor.nodeType === 3
    ? anchor.parentElement.closest("td, th")
    : anchor.closest?.("td, th");

  if (cell) {
    const row = cell.parentElement;
    const table = row.parentElement.closest("table");

    return {
      table,
      row,
      cell,
      rowIndex: row.rowIndex,
      cellIndex: cell.cellIndex,
      isWholeTable: false,
    };
  }

  const range = selection.getRangeAt(0);
  const common = range.commonAncestorContainer;

  const whole = common.querySelector?.("table") || common.closest?.("table");

  if (whole) {
    return {
      table: whole,
      row: whole.rows[0],
      cell: whole.rows[0]?.cells[0],
      rowIndex: 0,
      cellIndex: 0,
      isWholeTable: true,
    };
  }

  return null;
};

/* ------------------------------------------------------
   TABLE OPERATIONS
------------------------------------------------------ */

export const mergeCellsRight = (cell) => {
  if (!cell) return;
  const next = cell.nextElementSibling;
  if (!next) return;

  const c1 = parseInt(cell.getAttribute("colspan") || 1);
  const c2 = parseInt(next.getAttribute("colspan") || 1);

  cell.innerHTML += " " + next.innerHTML;
  cell.setAttribute("colspan", c1 + c2);
  next.remove();
};

export const mergeCellsDown = (cell, table, r, c) => {
  if (!cell || !table) return;

  const nextRow = table.rows[r + 1];
  if (!nextRow) return;

  const nextCell = nextRow.cells[c];
  if (!nextCell) return;

  const rs1 = parseInt(cell.getAttribute("rowspan") || 1);
  const rs2 = parseInt(nextCell.getAttribute("rowspan") || 1);

  cell.innerHTML += "<br/>" + nextCell.innerHTML;
  cell.setAttribute("rowspan", rs1 + rs2);
  nextCell.remove();
};

export const splitCell = (cell) => {
  if (!cell) return;

  const cs = parseInt(cell.getAttribute("colspan") || 1);

  if (cs > 1) {
    cell.removeAttribute("colspan");

    for (let i = 1; i < cs; i++) {
      const newC = cell.parentElement.insertCell(cell.cellIndex + 1);
      newC.innerHTML = "<br/>";
    }
  }

  cell.removeAttribute("rowspan");
};

export const setCellBackground = (cell, col, whole, table) => {
  if (whole) {
    table.querySelectorAll("td, th").forEach((c) => (c.style.background = col));
  } else {
    cell.style.background = col;
  }
};

export const setCellAlignment = (cell, align, whole, table) => {
  if (whole) {
    table.querySelectorAll("td, th").forEach((c) => (c.style.textAlign = align));
  } else {
    cell.style.textAlign = align;
  }
};

export const sortTable = (table, colIndex, ascending = true) => {
  if (!table || colIndex === undefined) return;
  
  const rows = Array.from(table.rows);
  const headerRow = rows[0];
  const dataRows = rows.slice(1);
  
  dataRows.sort((a, b) => {
    const aVal = a.cells[colIndex]?.textContent?.trim() || "";
    const bVal = b.cells[colIndex]?.textContent?.trim() || "";
    
    const aNum = parseFloat(aVal);
    const bNum = parseFloat(bVal);
    
    if (!isNaN(aNum) && !isNaN(bNum)) {
      return ascending ? aNum - bNum : bNum - aNum;
    }
    
    return ascending 
      ? aVal.localeCompare(bVal)
      : bVal.localeCompare(aVal);
  });
  
  // Re-insert sorted rows
  dataRows.forEach(row => headerRow.after(row));
};

export const calculateSum = (table, rowIndex, colIndex) => {
  if (!table) return "0";
  
  let sum = 0;
  for (let i = 1; i < table.rows.length; i++) {
    const cell = table.rows[i].cells[colIndex];
    if (cell) {
      const val = parseFloat(cell.textContent?.trim() || "0");
      if (!isNaN(val)) sum += val;
    }
  }
  
  return sum.toString();
};

/* ------------------------------------------------------
   FLOATING EDIT ICON
------------------------------------------------------ */

let currentIcon = null;

export const removeTableEditIcon = () => {
  if (currentIcon) currentIcon.remove();
  currentIcon = null;
};

export const addTableEditIcon = (table, onClick) => {
  removeTableEditIcon();

  const icon = document.createElement("div");
  icon.innerHTML = "⚙️";
  icon.className = "table-edit-button";

  icon.style.position = "absolute";
  icon.style.fontSize = "20px";
  icon.style.cursor = "pointer";
  icon.style.padding = "4px";
  icon.style.background = "white";
  icon.style.border = "1px solid #ccc";
  icon.style.borderRadius = "4px";
  icon.style.zIndex = "99999";

  document.body.appendChild(icon);

  const rect = table.getBoundingClientRect();

  icon.style.top = window.scrollY + rect.top - 20 + "px";
  icon.style.left = window.scrollX + rect.right - 25 + "px";

  icon.onclick = (e) => {
    e.stopPropagation();
    onClick(icon);
  };

  icon.tableRef = table;
  currentIcon = icon;

  return icon;
};
