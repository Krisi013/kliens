import { type TableData } from './Table'

function Summary({ tables } : { tables: TableData[] }) {
  const getStats = (type: string) => {
    const filtered = tables.filter((t) => t.type === type)
    if (filtered.length === 0) return { count: 0, avg: 0 }
    const avg = (filtered.reduce((sum, t) => sum + t.status, 0) / filtered.length) * 10
    return { count: filtered.length, avg: avg.toFixed(1) }
  };

  return (
    <div className="mt-8 p-6 bg-[#1a1d23] border border-gray-800 rounded-xl">
      <h3 className="text-sm font-bold mb-4 text-gray-400 uppercase text-center tracking-widest">Összesítő Statisztika</h3>
      <div className="flex flex-wrap justify-center gap-4">
        <div className="bg-gray-900 p-3 rounded-lg border border-gray-800 text-center min-w-[120px]">
          <p className="text-[10px] text-gray-500 uppercase">Összesen</p>
          <p className="text-xl font-black text-white">{tables.length} db</p>
        </div>
        {['snooker', 'air-hockey', 'foosball'].map(type => (
          <div key={type} className="bg-gray-900 p-3 rounded-lg border border-gray-800 text-center min-w-[120px]">
            <p className="text-[10px] text-gray-500 uppercase">{type === 'snooker' ? 'Billiárd' : type === 'air-hockey' ? 'Léghoki' : 'Csocsó'}</p>
            <p className="text-sm font-bold text-gray-300">{getStats(type).count} db ({getStats(type).avg}%)</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Summary