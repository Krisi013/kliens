import React, { useState } from 'react';
import { type TableData } from './Table';

interface AddTableProps {
  onAdd: (newTable: TableData) => void;
}

function AddTable({ onAdd }: AddTableProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'snooker',
    color: '#3b82f6',
    status: 10,
    category: 'normal',
    isLocked: false 
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTable: TableData = {
      id: Date.now(),
      name: formData.name || `Új ${formData.type}`,
      type: formData.type,
      category: formData.category,
      position: { x: 600, y: 390 },
      color: formData.color,
      status: formData.status,
      isLocked: formData.isLocked
    };

    onAdd(newTable);
    setIsOpen(false);
    setFormData({ name: '', type: 'snooker', color: '#3b82f6', status: 10, category: 'normal', isLocked: false });
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-8 transition-all duration-300">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all active:scale-95"
        >
          <span className="text-xl">+</span> Új asztal konfigurálása
        </button>
      ) : (
        <div className="bg-[#1a1d23] border border-gray-800 rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-bold uppercase text-xs tracking-widest">Új asztal felvétele</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">✕ Mégse</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Asztal neve: </label>
              <input
                required
                type="text"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Típus: </label>
                <select
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="snooker">Billiárd</option>
                  <option value="air-hockey">Léghoki</option>
                  <option value="foosball">Csocsó</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Szín: </label>
                <input
                  type="color"
                  className="h-11 w-full bg-gray-900 border border-gray-700 rounded-lg p-1 cursor-pointer"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-1 ml-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Kezdeti állapot: </label>
                <span className="text-xs font-bold text-blue-500">{formData.status}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: Number(e.target.value) })}
              />
              <div className="flex justify-between text-[10px] text-gray-600 mt-1 px-1">
                <span>Rossz ----------- Kiváló</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Kategória: </label>
                <select
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="kids">Gyermek</option>
                  <option value="normal">Normal</option>
                  <option value="competition">Kompetitív</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Szín: </label>
                <input
                  type="color"
                  className="h-11 w-full bg-gray-900 border border-gray-700 rounded-lg p-1 cursor-pointer"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gray-900 border border-gray-800 p-3 rounded-lg mt-2">
              <input
                type="checkbox"
                id="lockCheckbox"
                className="w-5 h-5 rounded bg-gray-800 border-gray-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
                checked={formData.isLocked}
                onChange={(e) => setFormData({ ...formData, isLocked: e.target.checked })}
              />
              <label htmlFor="lockCheckbox" className="flex flex-col cursor-pointer select-none">
                <span className="text-sm font-bold text-gray-300">Asztal rögzítése (isLocked)</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg mt-6 transition-all shadow-lg active:scale-95"
            >
              Mentés és Lehelyezés
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AddTable;