import { useState, useEffect } from "react"
import tablesData from "./data/tables.json"
import "tailwindcss"

import Settings from "./components/Settings"
import Room from "./components/Room"
import Summary from "./components/Summary"
import TableEditor from "./components/TableEdit"
import { type TableData, type RoomSize } from "./components/Table"
import AddTable from "./components/AddTable"

function App() {
  const [tables, setTables] = useState<TableData[]>(tablesData.map(t => ({ ...t, name: t.type, isLocked: t["is-locked"] ?? false })))
  const [roomSize, setRoomSize] = useState<RoomSize>({ w: 800, h: 500 })
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    const root = document.getElementById('root')
    if (root) {
      root.style.maxWidth = 'none'
      root.style.width = '100vw'
      root.style.margin = '0'
      root.style.padding = '0'
    }
    document.body.style.margin = '0'
    document.body.style.padding = '0'
  }, []);

  const handleResize = (newSize: RoomSize) => {
    if(window.confirm("A méret módosítása törli az összes asztalt. Folytatja?")) {
      setRoomSize(newSize);
      setTables([]); 
      setSelectedId(null);
    }
  };

  const handleUpdateTable = (updatedTable: TableData) => {
    setTables(tables.map(t => t.id === updatedTable.id ? updatedTable : t))
  };

  const handleDeleteTable = (id: number) => {
    setTables(tables.filter(t => t.id !== id))
    setSelectedId(null);
  };

  const handleAddTable = (newTable: TableData) => {
    setTables([...tables, newTable]);
  };

  const selectedTable = tables.find(t => t.id === selectedId) || null;

  return (
    <div className="flex h-screen w-screen bg-[#111418] font-sans overflow-hidden">
      
      <div className="flex-1 flex flex-col p-0 m-0 overflow-y-auto">
        
        <div className="w-full py-8">
          <header className="mb-4 text-center">
            <h1 className="text-5xl font-black text-white italic">Roomlie</h1>
          </header>

          <Settings roomSize={roomSize} onResize={handleResize} />
          
          <main className="w-full flex flex-col items-center">
            <h2 className="text-[10px] font-bold text-gray-700 mb-6 uppercase tracking-[0.4em]">Terem nézet</h2>
            <Room 
              roomSize={roomSize} 
              tables={tables} 
              sizes={sizes} 
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <Summary tables={tables} />
          </main>
        </div>
      </div>

      <TableEditor 
        table={selectedTable} 
        onUpdate={handleUpdateTable}
        onDelete={handleDeleteTable}
        onClose={() => setSelectedId(null)}
      />

      <AddTable onAdd={handleAddTable} />
    </div>
  )
}

const sizes = {
  "snooker": { w: 190, h: 100 },
  "air-hockey": { w: 140, h: 70 },
  "foosball": { w: 120, h: 60 }
};

export default App