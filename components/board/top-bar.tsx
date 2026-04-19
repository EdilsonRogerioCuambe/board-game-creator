"use client"

import { useState, useEffect } from "react"
import { useBoardStore, CANVAS_PRESETS } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Undo2, Redo2, Eye, Download, Settings, Check } from "lucide-react"

interface TopBarProps {
  onPreview: () => void
  onExport: () => void
}

export function TopBar({ onPreview, onExport }: TopBarProps) {
  const {
    fileName,
    setFileName,
    canvasPreset,
    setCanvasPreset,
    undo,
    redo,
    history,
    historyIndex,
    lastSaved,
    saveToLocalStorage,
  } = useBoardStore()

  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(fileName)
  const [isSaving, setIsSaving] = useState(false)

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      saveToLocalStorage()
      setIsSaving(true)
      setTimeout(() => setIsSaving(false), 1000)
    }, 30000)
    return () => clearInterval(interval)
  }, [saveToLocalStorage])

  const handleNameSubmit = () => {
    setFileName(editValue)
    setIsEditing(false)
  }

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  return (
    <div className="h-[52px] bg-background border-b border-border flex items-center justify-between px-4">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <span className="text-[15px] font-semibold text-foreground">BoardCraft</span>
        <div className="w-px h-5 bg-border" />
        
        {isEditing ? (
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleNameSubmit}
            onKeyDown={(e) => e.key === "Enter" && handleNameSubmit()}
            className="w-48 h-7 text-sm bg-card border-border"
            autoFocus
          />
        ) : (
          <button
            onClick={() => {
              setEditValue(fileName)
              setIsEditing(true)
            }}
            className="text-sm text-foreground hover:text-muted-foreground transition-colors"
          >
            {fileName}
          </button>
        )}

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {isSaving ? (
            <>
              <div className="w-2 h-2 rounded-full bg-chart-5 animate-pulse" />
              <span>Salvando...</span>
            </>
          ) : (
            <>
              <div className="w-2 h-2 rounded-full bg-[#30D158]" />
              <span>Salvo</span>
            </>
          )}
        </div>
      </div>

      {/* Center */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={undo}
          disabled={!canUndo}
          className="text-muted-foreground hover:text-foreground"
        >
          <Undo2 className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={redo}
          disabled={!canRedo}
          className="text-muted-foreground hover:text-foreground"
        >
          <Redo2 className="size-4" />
        </Button>
        
        <div className="w-px h-5 bg-border mx-1" />
        
        <Select value={canvasPreset} onValueChange={(v) => setCanvasPreset(v as keyof typeof CANVAS_PRESETS)}>
          <SelectTrigger className="w-40 h-8 text-xs bg-card border-border text-foreground">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            {Object.entries(CANVAS_PRESETS).map(([key, preset]) => (
              <SelectItem key={key} value={key} className="text-foreground">
                {preset.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onPreview}
          className="text-muted-foreground hover:text-foreground"
        >
          <Eye className="size-4 mr-1.5" />
          Visualizar
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="size-4 mr-1.5" />
              Exportar PDF
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-border">
            <DropdownMenuItem onClick={onExport} className="text-foreground cursor-pointer">
              PDF A3 300dpi (impressão)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onExport} className="text-foreground cursor-pointer">
              PDF A4 300dpi (impressão)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onExport} className="text-foreground cursor-pointer">
              PNG 4K (digital)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground hover:text-foreground"
        >
          <Settings className="size-4" />
        </Button>
      </div>
    </div>
  )
}
