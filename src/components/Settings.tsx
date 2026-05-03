import { useState } from 'react'
import { type RoomSize } from './Table'

interface SettingsProps {
  roomSize: RoomSize;
  onResize: (newSize: RoomSize) => void;
}

function Settings({ roomSize, onResize }: SettingsProps) {
  const [tempSize, setTempSize] = useState<RoomSize>(roomSize)

  return (
    <div className="p-4 bg-[#1a1d23] border border-gray-800 rounded-xl mb-6 text-center">
      <h3 className="font-bold mb-4 text-gray-300 uppercase text-xs tracking-widest">Terem beállításai</h3>
      <div className="flex justify-center items-center gap-6">
        <div className="flex flex-col items-center">
          <label className="text-[10px] text-gray-500 uppercase mb-1">Szélesség</label>
          <input 
            type="number" 
            className="border border-gray-700 rounded-md p-1 w-20 text-center bg-gray-900 text-white"
            value={tempSize.w} 
            onChange={(e) => setTempSize({ ...tempSize, w: Number(e.target.value) })}
          />
        </div>
        <div className="flex flex-col items-center">
          <label className="text-[10px] text-gray-500 uppercase mb-1">Magasság</label>
          <input 
            type="number" 
            className="border border-gray-700 rounded-md p-1 w-20 text-center bg-gray-900 text-white"
            value={tempSize.h} 
            onChange={(e) => setTempSize({ ...tempSize, h: Number(e.target.value) })} 
          />
        </div>
        <button 
          onClick={() => onResize(tempSize)}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-md transition-all self-end mb-1"
        >
          Méretezés és Törlés
        </button>
      </div>
    </div>
  )
}

export default Settings