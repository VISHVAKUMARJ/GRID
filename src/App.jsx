import "./App.css";
import { useState, useEffect } from "react";

function App() {

  // 🎨 Generate Soft Pastel Color
  const getRandomColor = () => {
    const r = Math.floor(Math.random() * 127 + 127);
    const g = Math.floor(Math.random() * 127 + 127);
    const b = Math.floor(Math.random() * 127 + 127);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const [columns, setColumns] = useState(() => {
    const savedColumns = localStorage.getItem("columns");
    return savedColumns
      ? JSON.parse(savedColumns)
      : [
          { id: 1, title: "Column 1", color: getRandomColor() },
          { id: 2, title: "Column 2", color: getRandomColor() },
        ];
  });

  const [editingId, setEditingId] = useState(null);

  // 💾 Save to Local Storage
  useEffect(() => {
    localStorage.setItem("columns", JSON.stringify(columns));
  }, [columns]);

  // ➕ Add Column (Auto Color)
  const addColumn = () => {
    const newColumn = {
      id: Date.now(),
      title: `Column ${columns.length + 1}`,
      color: getRandomColor(),
    };
    setColumns([...columns, newColumn]);
  };

  // ➖ Remove Column
  const removeColumn = () => {
    if (columns.length > 1) {
      setColumns(columns.slice(0, -1));
    }
  };

  // ✏ Update Title
  const updateTitle = (id, newTitle) => {
    setColumns(
      columns.map((col) =>
        col.id === id ? { ...col, title: newTitle } : col
      )
    );
  };

  // 🎨 Update Color (Manual Override)
  const updateColor = (id) => {
    setColumns(
      columns.map((col) =>
        col.id === id ? { ...col, color: getRandomColor() } : col
      )
    );
  };

  // 🔄 Reorder Column
  const reorderColumn = (id, newIndex) => {
    newIndex = Number(newIndex);

    if (isNaN(newIndex) || newIndex < 1 || newIndex > columns.length) {
      return;
    }

    const currentIndex = columns.findIndex((col) => col.id === id);
    if (currentIndex === -1) return;

    const updatedColumns = [...columns];
    const [movedColumn] = updatedColumns.splice(currentIndex, 1);
    updatedColumns.splice(newIndex - 1, 0, movedColumn);

    setColumns(updatedColumns);
  };

  return (
    <div className="container">
      <h1>Dynamic Grid Board</h1>

      <div className="controls">
        <button onClick={addColumn}>+</button>
        <button onClick={removeColumn}>-</button>
      </div>

      <div className="board">
        {columns.map((col) => (
          <div
            key={col.id}
            className="column"
            style={{ backgroundColor: col.color }}
          >
            {editingId === col.id ? (
              <>
                <input
                  type="text"
                  value={col.title}
                  onChange={(e) => updateTitle(col.id, e.target.value)}
                />

                <button onClick={() => updateColor(col.id)}>
                  Auto Color
                </button>

                <input
                  type="number"
                  placeholder="Move to position"
                  min="1"
                  max={columns.length}
                  onBlur={(e) =>
                    reorderColumn(col.id, e.target.value)
                  }
                />

                <button onClick={() => setEditingId(null)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <h3>{col.title}</h3>
                <button onClick={() => setEditingId(col.id)}>
                  Edit
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;