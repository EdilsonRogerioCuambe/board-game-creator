"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { useBoardStore, BoardElement } from "@/lib/store"
import { cn } from "@/lib/utils"

interface CanvasProps {
  canvasWidth: number
  canvasHeight: number
}

function ShapeElement({ element, isSelected, onSelect }: { 
  element: BoardElement
  isSelected: boolean
  onSelect: (id: string, addToSelection: boolean) => void
}) {
  const getShapePath = () => {
    const { width: w, height: h, shapeType } = element
    
    switch (shapeType) {
      case "rect":
        return null // Use rect element
      case "rounded-rect":
        return null // Use rect with rx
      case "circle":
        return null // Use ellipse
      case "triangle":
        return `M ${w/2} 0 L ${w} ${h} L 0 ${h} Z`
      case "diamond":
        return `M ${w/2} 0 L ${w} ${h/2} L ${w/2} ${h} L 0 ${h/2} Z`
      case "star": {
        const cx = w / 2, cy = h / 2
        const outerR = Math.min(w, h) / 2
        const innerR = outerR * 0.4
        const points = 5
        let path = ""
        for (let i = 0; i < points * 2; i++) {
          const r = i % 2 === 0 ? outerR : innerR
          const angle = (Math.PI / points) * i - Math.PI / 2
          const x = cx + r * Math.cos(angle)
          const y = cy + r * Math.sin(angle)
          path += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`
        }
        return path + " Z"
      }
      case "hex": {
        const cx = w / 2, cy = h / 2
        const r = Math.min(w, h) / 2
        let path = ""
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 2
          const x = cx + r * Math.cos(angle)
          const y = cy + r * Math.sin(angle)
          path += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`
        }
        return path + " Z"
      }
      case "pentagon": {
        const cx = w / 2, cy = h / 2
        const r = Math.min(w, h) / 2
        let path = ""
        for (let i = 0; i < 5; i++) {
          const angle = (Math.PI * 2 / 5) * i - Math.PI / 2
          const x = cx + r * Math.cos(angle)
          const y = cy + r * Math.sin(angle)
          path += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`
        }
        return path + " Z"
      }
      case "cross":
        const t = Math.min(w, h) / 3
        return `M ${t} 0 H ${w-t} V ${t} H ${w} V ${h-t} H ${w-t} V ${h} H ${t} V ${h-t} H 0 V ${t} H ${t} Z`
      case "line":
        return `M 0 ${h/2} L ${w} ${h/2}`
      default:
        return null
    }
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect(element.id, e.shiftKey)
  }

  const shapePath = getShapePath()

  return (
    <g
      transform={`translate(${element.x}, ${element.y}) rotate(${element.rotation || 0}, ${element.width/2}, ${element.height/2})`}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      {element.shapeType === "rect" || element.shapeType === "rounded-rect" ? (
        <rect
          width={element.width}
          height={element.height}
          rx={element.borderRadius || 0}
          fill={element.fill || "#CCCCCC"}
          stroke={element.stroke || "none"}
          strokeWidth={element.strokeWidth || 0}
        />
      ) : element.shapeType === "circle" ? (
        <ellipse
          cx={element.width / 2}
          cy={element.height / 2}
          rx={element.width / 2}
          ry={element.height / 2}
          fill={element.fill || "#CCCCCC"}
          stroke={element.stroke || "none"}
          strokeWidth={element.strokeWidth || 0}
        />
      ) : shapePath ? (
        <path
          d={shapePath}
          fill={element.shapeType === "line" ? "none" : (element.fill || "#CCCCCC")}
          stroke={element.stroke || (element.shapeType === "line" ? "#CCCCCC" : "none")}
          strokeWidth={element.strokeWidth || (element.shapeType === "line" ? 2 : 0)}
        />
      ) : null}
      
      {isSelected && (
        <>
          <rect
            x={-2}
            y={-2}
            width={element.width + 4}
            height={element.height + 4}
            fill="none"
            stroke="#0A84FF"
            strokeWidth={2}
            strokeDasharray="4 2"
          />
          {/* Selection handles */}
          {[
            { x: -4, y: -4 },
            { x: element.width / 2 - 4, y: -4 },
            { x: element.width, y: -4 },
            { x: element.width, y: element.height / 2 - 4 },
            { x: element.width, y: element.height },
            { x: element.width / 2 - 4, y: element.height },
            { x: -4, y: element.height },
            { x: -4, y: element.height / 2 - 4 },
          ].map((pos, i) => (
            <rect
              key={i}
              x={pos.x}
              y={pos.y}
              width={8}
              height={8}
              fill="#0A84FF"
              stroke="#FFFFFF"
              strokeWidth={1}
              style={{ cursor: "nwse-resize" }}
            />
          ))}
          {/* Rotation handle */}
          <circle
            cx={element.width / 2}
            cy={-20}
            r={6}
            fill="#0A84FF"
            stroke="#FFFFFF"
            strokeWidth={1}
            style={{ cursor: "grab" }}
          />
          <line
            x1={element.width / 2}
            y1={-14}
            x2={element.width / 2}
            y2={-4}
            stroke="#0A84FF"
            strokeWidth={1}
          />
        </>
      )}
    </g>
  )
}

function TextElement({ element, isSelected, onSelect }: {
  element: BoardElement
  isSelected: boolean
  onSelect: (id: string, addToSelection: boolean) => void
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect(element.id, e.shiftKey)
  }

  return (
    <g
      transform={`translate(${element.x}, ${element.y}) rotate(${element.rotation || 0}, ${element.width/2}, ${element.height/2})`}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <text
        x={element.textAlign === "center" ? element.width / 2 : element.textAlign === "right" ? element.width : 0}
        y={element.height / 2}
        textAnchor={element.textAlign === "center" ? "middle" : element.textAlign === "right" ? "end" : "start"}
        dominantBaseline="middle"
        fill={element.fill || "#FFFFFF"}
        fontFamily={element.fontFamily || "Inter, system-ui"}
        fontSize={element.fontSize || 24}
        fontWeight={element.fontWeight || "400"}
        fontStyle={element.fontStyle || "normal"}
        letterSpacing={element.letterSpacing || 0}
      >
        {element.text}
      </text>
      
      {isSelected && (
        <>
          <rect
            x={-2}
            y={-2}
            width={element.width + 4}
            height={element.height + 4}
            fill="none"
            stroke="#0A84FF"
            strokeWidth={2}
            strokeDasharray="4 2"
          />
          {[
            { x: -4, y: -4 },
            { x: element.width, y: -4 },
            { x: element.width, y: element.height },
            { x: -4, y: element.height },
          ].map((pos, i) => (
            <rect
              key={i}
              x={pos.x}
              y={pos.y}
              width={8}
              height={8}
              fill="#0A84FF"
              stroke="#FFFFFF"
              strokeWidth={1}
            />
          ))}
        </>
      )}
    </g>
  )
}

export function Canvas({ canvasWidth, canvasHeight }: CanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  
  const {
    elements,
    selectedIds,
    selectElement,
    deselectAll,
    updateElement,
    addElement,
    activeTool,
    setActiveTool,
    zoom,
    setZoom,
    panX,
    panY,
    setPan,
    showGrid,
    snapToGrid,
    gridSize,
    backgroundColor,
    pathConfig,
  } = useBoardStore()

  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawStart, setDrawStart] = useState({ x: 0, y: 0 })
  const [drawCurrent, setDrawCurrent] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [dragElementStart, setDragElementStart] = useState({ x: 0, y: 0 })

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      
      switch (e.key.toLowerCase()) {
        case "v":
          setActiveTool("select")
          break
        case "h":
          setActiveTool("pan")
          break
        case "g":
          if (!e.metaKey && !e.ctrlKey) {
            useBoardStore.getState().toggleGrid()
          }
          break
        case "delete":
        case "backspace":
          selectedIds.forEach(id => useBoardStore.getState().removeElement(id))
          break
        case "escape":
          deselectAll()
          break
        case "a":
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault()
            useBoardStore.getState().selectAll()
          }
          break
        case "d":
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault()
            selectedIds.forEach(id => useBoardStore.getState().duplicateElement(id))
          }
          break
        case "z":
          if (e.metaKey || e.ctrlKey) {
            if (e.shiftKey) {
              useBoardStore.getState().redo()
            } else {
              useBoardStore.getState().undo()
            }
          }
          break
        case "arrowup":
          e.preventDefault()
          selectedIds.forEach(id => {
            const el = elements.find(e => e.id === id)
            if (el) updateElement(id, { y: el.y - (e.shiftKey ? 10 : 1) })
          })
          break
        case "arrowdown":
          e.preventDefault()
          selectedIds.forEach(id => {
            const el = elements.find(e => e.id === id)
            if (el) updateElement(id, { y: el.y + (e.shiftKey ? 10 : 1) })
          })
          break
        case "arrowleft":
          e.preventDefault()
          selectedIds.forEach(id => {
            const el = elements.find(e => e.id === id)
            if (el) updateElement(id, { x: el.x - (e.shiftKey ? 10 : 1) })
          })
          break
        case "arrowright":
          e.preventDefault()
          selectedIds.forEach(id => {
            const el = elements.find(e => e.id === id)
            if (el) updateElement(id, { x: el.x + (e.shiftKey ? 10 : 1) })
          })
          break
      }
    }
    
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedIds, elements, updateElement, deselectAll, setActiveTool])

  // Handle wheel for zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -0.1 : 0.1
      setZoom(zoom + delta)
    }
  }, [zoom, setZoom])

  const getMousePos = useCallback((e: React.MouseEvent) => {
    if (!svgRef.current) return { x: 0, y: 0 }
    const rect = svgRef.current.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left - panX) / zoom,
      y: (e.clientY - rect.top - panY) / zoom,
    }
  }, [zoom, panX, panY])

  const snapToGridValue = useCallback((value: number) => {
    if (!snapToGrid) return value
    return Math.round(value / gridSize) * gridSize
  }, [snapToGrid, gridSize])

  const handleMouseDown = (e: React.MouseEvent) => {
    const pos = getMousePos(e)
    
    if (activeTool === "pan" || e.button === 1 || (e.button === 0 && e.shiftKey)) {
      setIsPanning(true)
      setPanStart({ x: e.clientX - panX, y: e.clientY - panY })
      return
    }

    if (activeTool === "select") {
      // Check if clicking on empty space
      deselectAll()
    }

    // Shape drawing tools
    const shapeTools = ["rect", "circle", "hex", "triangle", "diamond", "star", "line", "curve", "rounded-rect", "pentagon", "cross"]
    if (shapeTools.includes(activeTool)) {
      setIsDrawing(true)
      const snappedPos = {
        x: snapToGridValue(pos.x),
        y: snapToGridValue(pos.y),
      }
      setDrawStart(snappedPos)
      setDrawCurrent(snappedPos)
    }

    if (activeTool === "text") {
      const id = addElement({
        type: "text",
        x: snapToGridValue(pos.x),
        y: snapToGridValue(pos.y),
        width: 200,
        height: 40,
        rotation: 0,
        locked: false,
        visible: true,
        text: "Novo texto",
        fontSize: 24,
        fontFamily: "Inter",
        fontWeight: "400",
        textAlign: "left",
        fill: "#FFFFFF",
      })
      selectElement(id)
      setActiveTool("select")
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan(e.clientX - panStart.x, e.clientY - panStart.y)
      return
    }

    if (isDrawing) {
      const pos = getMousePos(e)
      setDrawCurrent({
        x: snapToGridValue(pos.x),
        y: snapToGridValue(pos.y),
      })
    }

    if (isDragging && selectedIds.length > 0) {
      const pos = getMousePos(e)
      const dx = pos.x - dragStart.x
      const dy = pos.y - dragStart.y
      
      selectedIds.forEach(id => {
        const el = elements.find(e => e.id === id)
        if (el) {
          updateElement(id, {
            x: snapToGridValue(dragElementStart.x + dx),
            y: snapToGridValue(dragElementStart.y + dy),
          })
        }
      })
    }
  }

  const handleMouseUp = () => {
    if (isPanning) {
      setIsPanning(false)
    }

    if (isDrawing) {
      const width = Math.abs(drawCurrent.x - drawStart.x)
      const height = Math.abs(drawCurrent.y - drawStart.y)
      const x = Math.min(drawStart.x, drawCurrent.x)
      const y = Math.min(drawStart.y, drawCurrent.y)

      if (width > 5 || height > 5) {
        const id = addElement({
          type: "shape",
          shapeType: activeTool,
          x,
          y,
          width: Math.max(width, 20),
          height: Math.max(height, 20),
          rotation: 0,
          locked: false,
          visible: true,
          fill: pathConfig.colorA,
          stroke: pathConfig.showBorder ? pathConfig.borderColor : undefined,
          strokeWidth: pathConfig.showBorder ? pathConfig.borderWidth : 0,
          borderRadius: activeTool === "rounded-rect" ? 12 : 0,
        })
        selectElement(id)
      }
      
      setIsDrawing(false)
    }

    if (isDragging) {
      setIsDragging(false)
      useBoardStore.getState().saveToHistory()
    }
  }

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === svgRef.current || (e.target as Element).classList.contains("canvas-bg")) {
      deselectAll()
    }
  }

  const handleElementDragStart = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const el = elements.find(el => el.id === id)
    if (!el || el.locked) return

    if (!selectedIds.includes(id)) {
      selectElement(id, e.shiftKey)
    }

    setIsDragging(true)
    const pos = getMousePos(e)
    setDragStart(pos)
    setDragElementStart({ x: el.x, y: el.y })
  }

  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex)

  // Preview shape while drawing
  const getPreviewShape = () => {
    if (!isDrawing) return null
    
    const width = Math.abs(drawCurrent.x - drawStart.x)
    const height = Math.abs(drawCurrent.y - drawStart.y)
    const x = Math.min(drawStart.x, drawCurrent.x)
    const y = Math.min(drawStart.y, drawCurrent.y)

    return {
      x,
      y,
      width: Math.max(width, 1),
      height: Math.max(height, 1),
    }
  }

  const previewShape = getPreviewShape()

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-hidden bg-[#18181a] relative"
      onWheel={handleWheel}
    >
      {/* Grid pattern background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: showGrid 
            ? `radial-gradient(circle, #333336 1px, transparent 1px)`
            : "none",
          backgroundSize: `${gridSize * zoom}px ${gridSize * zoom}px`,
          backgroundPosition: `${panX}px ${panY}px`,
        }}
      />

      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleCanvasClick}
        style={{ cursor: isPanning ? "grabbing" : activeTool === "pan" ? "grab" : "default" }}
      >
        <g transform={`translate(${panX}, ${panY}) scale(${zoom})`}>
          {/* Board document area */}
          <g transform={`translate(${50}, ${50})`}>
            {/* Shadow */}
            <rect
              x={10}
              y={10}
              width={canvasWidth}
              height={canvasHeight}
              fill="rgba(0,0,0,0.5)"
              rx={4}
            />
            
            {/* Canvas background */}
            <rect
              className="canvas-bg"
              width={canvasWidth}
              height={canvasHeight}
              fill={backgroundColor}
              stroke="#444"
              strokeWidth={1}
              rx={2}
            />

            {/* Print margin guide (dashed) */}
            <rect
              x={37.8}
              y={37.8}
              width={canvasWidth - 75.6}
              height={canvasHeight - 75.6}
              fill="none"
              stroke="#555"
              strokeWidth={1}
              strokeDasharray="8 4"
              opacity={0.5}
            />

            {/* Elements */}
            {sortedElements.map((element) => {
              if (!element.visible) return null
              
              const isSelected = selectedIds.includes(element.id)
              
              if (element.type === "shape") {
                return (
                  <g
                    key={element.id}
                    onMouseDown={(e) => handleElementDragStart(element.id, e)}
                  >
                    <ShapeElement
                      element={element}
                      isSelected={isSelected}
                      onSelect={selectElement}
                    />
                  </g>
                )
              }
              
              if (element.type === "text") {
                return (
                  <g
                    key={element.id}
                    onMouseDown={(e) => handleElementDragStart(element.id, e)}
                  >
                    <TextElement
                      element={element}
                      isSelected={isSelected}
                      onSelect={selectElement}
                    />
                  </g>
                )
              }
              
              return null
            })}

            {/* Drawing preview */}
            {previewShape && (
              <rect
                x={previewShape.x}
                y={previewShape.y}
                width={previewShape.width}
                height={previewShape.height}
                fill="rgba(10, 132, 255, 0.2)"
                stroke="#0A84FF"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
            )}
          </g>
        </g>
      </svg>
    </div>
  )
}
