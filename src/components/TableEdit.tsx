import { type TableData } from './Table'

interface TableEditorProps {
  table: TableData | null
  onUpdate: (updatedTable: TableData) => void
  onClose: () => void
  onDelete: (id: number) => void
}

function TableEditor({ table, onUpdate, onClose, onDelete }: TableEditorProps) {
  if (!table) return (
      <div className="w-80 bg-[#1a1d23] border-l border-gray-800 p-6 flex items-center justify-center text-gray-500 italic text-center">
        <h3 className="font-bold text-gray-200 uppercase text-xs tracking-widest">Asztal adatai</h3>
        <p className="text-sm">Válassz ki egy asztalt a szerkesztéshez!</p>
    </div>
  )


  return (
    <div className="w-80 bg-[#1a1d23] border-l border-gray-800 shadow-xl p-6 flex flex-col gap-6 overflow-y-auto text-white">
      <div className="flex justify-between items-center border-b border-gray-800 pb-3">
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">✕</button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-wider">Megnevezés</label>
          <input 
            type="text" 
            className="w-full border border-gray-700 rounded-lg p-2 text-sm bg-gray-900 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={table.name}
            onChange={(e) => onUpdate({ ...table, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-wider">
            Állapot: {table.status}/10
          </label>
          <input 
            type="range" min="1" max="10" 
            className="w-full accent-blue-600 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            value={table.status}
            onChange={(e) => onUpdate({ ...table, status: Number(e.target.value) })}
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-wider">Szín</label>
          <div className="flex items-center gap-3">
            <input 
              type="color" 
              className="w-12 h-10 border border-gray-700 rounded cursor-pointer bg-gray-900"
              value={table.color}
              onChange={(e) => onUpdate({ ...table, color: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-800 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Típus: </span>
            <span className="text-xs font-semibold text-gray-300 bg-gray-800 px-2 py-0.5 rounded">{table.type}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Kategória: </span>
            <span className="text-xs font-semibold text-gray-300">{table.category || "Nincs megadva"}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Pozíció: </span>
            <span className="text-xs font-mono text-blue-400">X: {table.position.x} | Y: {table.position.y}</span>
          </div>
        </div>

        <div className={`flex items-center justify-between p-3 rounded-lg border transition-all ${table.isLocked ? 'bg-blue-600/10 border-blue-600/50' : 'bg-gray-900 border-gray-800'}`}>
          <div className="flex flex-col">
          <input 
            type="checkbox" 
            className="w-5 h-5 rounded border-gray-700 text-blue-600 focus:ring-blue-500 cursor-pointer bg-gray-800"
            checked={table.isLocked || false}
            onChange={(e) => onUpdate({ ...table, isLocked: e.target.checked })}
          />
            <span className="text-xs font-bold text-gray-200">Asztal rögzítése (isLocked)</span>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <button 
          onClick={onDelete.bind(null, table.id)}
          className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 px-4 rounded-lg transition-all shadow-lg active:scale-95 text-sm"
        >
          Asztal törlése
        </button>
      </div>

      
    </div>
  )
}

export default TableEditor