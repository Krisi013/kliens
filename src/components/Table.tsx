export interface TableData {
  id: number
  name: string
  type: string
  category: string
  position: { x: number; y: number }
  color: string
  status: number
  isLocked: boolean
}

export interface RoomSize {
  w: number
  h: number
}

interface TableProps {
  table: TableData
  size: { w: number; h: number }
  isSelected: boolean
  onSelect: (id: number) => void
}

function Table({ table, size, isSelected, onSelect }: TableProps) {
  return (
    <div
      onClick={() => onSelect(table.id)}
      style={{
        position: "absolute",
        left: table.position.x,
        top: table.position.y,
        width: size.w,
        height: size.h,
        backgroundColor: table.color,
        opacity: table.status / 10,
        borderRadius: 8,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        cursor: "pointer",
        border: isSelected ? "3px solid #3b82f6" : "1px solid rgba(0,0,0,0.1)",
        boxShadow: isSelected ? "0 0 15px rgba(59, 130, 246, 0.5)" : "0 2px 4px rgba(0,0,0,0.2)",
        transition: "all 0.2s ease",
        zIndex: isSelected ? 10 : 1
      }}
    >
      <span className="text-[10px] font-bold uppercase opacity-70">{table.type}</span>
      <span className="font-medium text-xs">{table.name || "Névtelen"}</span>
    </div>
  )
}

export default Table