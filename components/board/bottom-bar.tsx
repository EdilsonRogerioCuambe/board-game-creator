"use client"

import { useBoardStore, CANVAS_PRESETS } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Grid3X3, Magnet, Minus, Plus, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function BottomBar() {
  const {
    zoom,
    setZoom,
    showGrid,
    toggleGrid,
    snapToGrid,
    toggleSnap,
    fitToScreen,
    resetZoom,
    canvasPreset,
    elements,
  } = useBoardStore()

  const preset = CANVAS_PRESETS[canvasPreset]
  const zoomPercentage = Math.round(zoom * 100)

  return (
    <div className="h-10 bg-background border-t border-border flex items-center justify-between px-4">
      {/* Left side - Grid controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggleGrid}
          title="Mostrar grade (G)"
          className={cn(
            "text-muted-foreground",
            showGrid && "bg-secondary text-foreground"
          )}
        >
          <Grid3X3 className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggleSnap}
          title="Snap na grade"
          className={cn(
            "text-muted-foreground",
            snapToGrid && "bg-secondary text-foreground"
          )}
        >
          <Magnet className="size-4" />
        </Button>
      </div>

      {/* Center - Zoom controls */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setZoom(zoom - 0.1)}
          disabled={zoom <= 0.1}
          className="text-muted-foreground hover:text-foreground"
        >
          <Minus className="size-4" />
        </Button>
        
        <div className="flex items-center gap-2 w-32">
          <Slider
            value={[zoom * 100]}
            onValueChange={([v]) => setZoom(v / 100)}
            min={10}
            max={300}
            step={5}
            className="w-full"
          />
        </div>
        
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setZoom(zoom + 0.1)}
          disabled={zoom >= 3}
          className="text-muted-foreground hover:text-foreground"
        >
          <Plus className="size-4" />
        </Button>

        <span className="text-xs text-muted-foreground w-10 text-center">
          {zoomPercentage}%
        </span>

        <div className="w-px h-4 bg-border" />

        <Button
          variant="ghost"
          size="sm"
          onClick={fitToScreen}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          <Maximize2 className="size-3 mr-1" />
          Ajustar
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={resetZoom}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          100%
        </Button>
      </div>

      {/* Right side - Canvas info */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span>
          {preset.label} · {preset.width}×{preset.height}{preset.isPixels ? "px" : "mm"}
        </span>
        <span>{elements.length} elementos</span>
      </div>
    </div>
  )
}
