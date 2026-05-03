import Table, { type TableData } from './Table'

interface RoomProps {
  roomSize: { w: number; h: number }
  tables: TableData[]
  sizes: Record<string, { w: number; h: number }>
  selectedId: number | null
  onSelect: (id: number) => void
}

function Room({ roomSize, tables, sizes, selectedId, onSelect }: RoomProps) {
  return (
    <div className="flex justify-center w-full">
      <div 
        style={{ 
          position: "relative", 
          width: roomSize.w, 
          height: roomSize.h, 
          background: "#fff", 
          border: "1px solid #ddd",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)" 
        }}
      >
        {tables.map((table) => (
          <Table 
            key={table.id} 
            table={table} 
            size={sizes[table.type]} 
            isSelected={table.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}

export default Room