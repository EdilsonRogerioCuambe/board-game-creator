"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { useBoardStore } from "@/lib/store"
import { TopBar } from "./top-bar"
import { LeftPanel } from "./left-panel"
import { Canvas } from "./canvas"
import { RightPanel } from "./right-panel"
import { BottomBar } from "./bottom-bar"
import { WelcomeModal } from "./welcome-modal"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

// Dynamic import to avoid jsPDF SSR issues
const ExportModal = dynamic(
  () => import("./export-modal").then((mod) => mod.ExportModal),
  { ssr: false }
)

export function BoardCraft() {
  const { 
    getCanvasDimensions, 
    loadFromLocalStorage,
    elements,
    backgroundColor,
  } = useBoardStore()
  
  const [showExportModal, setShowExportModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const canvasRef = useRef<SVGSVGElement>(null)

  // Load from localStorage on mount
  useEffect(() => {
    const hasSaved = localStorage.getItem("boardcraft-save")
    if (hasSaved) {
      loadFromLocalStorage()
    }
  }, [loadFromLocalStorage])

  // Auto-save on changes
  useEffect(() => {
    const saveTimer = setTimeout(() => {
      useBoardStore.getState().saveToLocalStorage()
    }, 2000)
    return () => clearTimeout(saveTimer)
  }, [elements, backgroundColor])

  const { width: canvasWidth, height: canvasHeight } = getCanvasDimensions()

  // Sort elements by z-index for rendering
  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex)

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <TopBar 
        onPreview={() => setShowPreviewModal(true)} 
        onExport={() => setShowExportModal(true)} 
      />
      
      <div className="flex-1 flex overflow-hidden">
        <LeftPanel />
        <Canvas canvasWidth={canvasWidth} canvasHeight={canvasHeight} />
        <RightPanel />
      </div>
      
      <BottomBar />

      {/* Welcome Modal */}
      <WelcomeModal />

      {/* Export Modal */}
      <ExportModal 
        open={showExportModal} 
        onOpenChange={setShowExportModal}
        canvasRef={canvasRef}
      />

      {/* Preview Modal */}
      <Dialog open={showPreviewModal} onOpenChange={setShowPreviewModal}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] w-auto h-auto p-0 bg-[#18181a] border-border overflow-auto">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
            onClick={() => setShowPreviewModal(false)}
          >
            <X className="size-5" />
          </Button>
          
          <div className="p-8 flex items-center justify-center min-h-[80vh]">
            <svg
              className="canvas-svg-export max-w-full max-h-[80vh] shadow-2xl"
              viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
              style={{ backgroundColor }}
            >
              {sortedElements.map((element) => {
                if (!element.visible) return null

                if (element.type === "shape") {
                  const getShapePath = () => {
                    const { width: w, height: h, shapeType } = element
                    switch (shapeType) {
                      case "triangle":
                        return `M ${w/2} 0 L ${w} ${h} L 0 ${h} Z`
                      case "diamond":
                        return `M ${w/2} 0 L ${w} ${h/2} L ${w/2} ${h} L 0 ${h/2} Z`
                      case "star": {
                        const cx = w / 2, cy = h / 2
                        const outerR = Math.min(w, h) / 2
                        const innerR = outerR * 0.4
                        let path = ""
                        for (let i = 0; i < 10; i++) {
                          const r = i % 2 === 0 ? outerR : innerR
                          const angle = (Math.PI / 5) * i - Math.PI / 2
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
                      case "cross": {
                        const t = Math.min(w, h) / 3
                        return `M ${t} 0 H ${w-t} V ${t} H ${w} V ${h-t} H ${w-t} V ${h} H ${t} V ${h-t} H 0 V ${t} H ${t} Z`
                      }
                      default:
                        return null
                    }
                  }

                  const shapePath = getShapePath()

                  return (
                    <g
                      key={element.id}
                      transform={`translate(${element.x}, ${element.y}) rotate(${element.rotation || 0}, ${element.width/2}, ${element.height/2})`}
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
                          fill={element.fill || "#CCCCCC"}
                          stroke={element.stroke || "none"}
                          strokeWidth={element.strokeWidth || 0}
                        />
                      ) : null}
                    </g>
                  )
                }

                if (element.type === "text") {
                  return (
                    <g
                      key={element.id}
                      transform={`translate(${element.x}, ${element.y}) rotate(${element.rotation || 0}, ${element.width/2}, ${element.height/2})`}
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
                    </g>
                  )
                }

                return null
              })}
            </svg>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
