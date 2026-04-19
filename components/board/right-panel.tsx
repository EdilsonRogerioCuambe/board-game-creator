"use client"

import { useBoardStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ChevronDown,
  ChevronRight,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

function ColorPicker({ 
  value, 
  onChange, 
  label 
}: { 
  value: string
  onChange: (color: string) => void
  label?: string 
}) {
  return (
    <div className="flex items-center gap-2">
      {label && <span className="text-xs text-muted-foreground w-12 shrink-0">{label}</span>}
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent shrink-0"
      />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 h-7 text-xs bg-card border-border text-foreground font-mono uppercase"
      />
    </div>
  )
}

function PropertySection({ 
  title, 
  children, 
  defaultOpen = true 
}: { 
  title: string
  children: React.ReactNode
  defaultOpen?: boolean 
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2.5 px-4 text-xs font-medium text-foreground hover:bg-secondary/50 transition-colors"
      >
        {title}
        {isOpen ? <ChevronDown className="size-3" /> : <ChevronRight className="size-3" />}
      </button>
      {isOpen && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  )
}

function NumberInput({ 
  value, 
  onChange, 
  label, 
  suffix = "px" 
}: { 
  value: number
  onChange: (value: number) => void
  label: string
  suffix?: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground w-8">{label}</span>
      <div className="flex-1 relative">
        <Input
          type="number"
          value={Math.round(value)}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-7 text-xs bg-card border-border text-foreground pr-8"
        />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
          {suffix}
        </span>
      </div>
    </div>
  )
}

export function RightPanel() {
  const {
    elements,
    selectedIds,
    updateElement,
    removeElement,
    duplicateElement,
    bringToFront,
    sendToBack,
    bringForward,
    sendBackward,
  } = useBoardStore()

  const selectedElements = elements.filter(el => selectedIds.includes(el.id))
  const selectedElement = selectedElements[0]
  const hasSelection = selectedElements.length > 0

  const handleUpdate = (updates: Record<string, unknown>) => {
    selectedIds.forEach(id => {
      updateElement(id, updates)
    })
  }

  const FONTS = [
    "Inter",
    "Arial",
    "Georgia",
    "Playfair Display",
    "Bebas Neue",
    "Oswald",
    "Montserrat",
  ]

  return (
    <div className="w-[260px] bg-card border-l border-border flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
          Propriedades
        </span>
      </div>

      <ScrollArea className="flex-1">
        {!hasSelection ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Selecione um elemento para editar suas propriedades
          </div>
        ) : (
          <>
            {/* Quick actions */}
            <div className="p-4 border-b border-border flex gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => selectedIds.forEach(id => duplicateElement(id))}
                title="Duplicar"
                className="text-muted-foreground hover:text-foreground"
              >
                <Copy className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => selectedIds.forEach(id => removeElement(id))}
                title="Deletar"
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </Button>
              <div className="w-px h-6 bg-border mx-1" />
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => selectedIds.forEach(id => bringToFront(id))}
                title="Trazer para frente"
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowUp className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => selectedIds.forEach(id => sendToBack(id))}
                title="Enviar para trás"
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowDown className="size-4" />
              </Button>
              <div className="w-px h-6 bg-border mx-1" />
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => handleUpdate({ locked: !selectedElement.locked })}
                title={selectedElement.locked ? "Desbloquear" : "Bloquear"}
                className="text-muted-foreground hover:text-foreground"
              >
                {selectedElement.locked ? <Lock className="size-4" /> : <Unlock className="size-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => handleUpdate({ visible: !selectedElement.visible })}
                title={selectedElement.visible ? "Ocultar" : "Mostrar"}
                className="text-muted-foreground hover:text-foreground"
              >
                {selectedElement.visible ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
              </Button>
            </div>

            {/* Transform */}
            <PropertySection title="Posição & Tamanho">
              <div className="grid grid-cols-2 gap-2">
                <NumberInput
                  label="X"
                  value={selectedElement.x}
                  onChange={(v) => handleUpdate({ x: v })}
                />
                <NumberInput
                  label="Y"
                  value={selectedElement.y}
                  onChange={(v) => handleUpdate({ y: v })}
                />
                <NumberInput
                  label="W"
                  value={selectedElement.width}
                  onChange={(v) => handleUpdate({ width: v })}
                />
                <NumberInput
                  label="H"
                  value={selectedElement.height}
                  onChange={(v) => handleUpdate({ height: v })}
                />
              </div>
              <NumberInput
                label="Rot"
                value={selectedElement.rotation}
                onChange={(v) => handleUpdate({ rotation: v })}
                suffix="°"
              />
            </PropertySection>

            {/* Fill & Stroke (for shapes) */}
            {selectedElement.type === "shape" && (
              <>
                <PropertySection title="Preenchimento">
                  <ColorPicker
                    value={selectedElement.fill || "#CCCCCC"}
                    onChange={(c) => handleUpdate({ fill: c })}
                  />
                </PropertySection>

                <PropertySection title="Contorno">
                  <ColorPicker
                    value={selectedElement.stroke || "#000000"}
                    onChange={(c) => handleUpdate({ stroke: c })}
                  />
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Espessura:</span>
                      <span>{selectedElement.strokeWidth || 0}px</span>
                    </div>
                    <Slider
                      value={[selectedElement.strokeWidth || 0]}
                      onValueChange={([v]) => handleUpdate({ strokeWidth: v })}
                      min={0}
                      max={20}
                      step={0.5}
                    />
                  </div>
                  {(selectedElement.shapeType === "rect" || selectedElement.shapeType === "rounded-rect") && (
                    <div>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Raio borda:</span>
                        <span>{selectedElement.borderRadius || 0}px</span>
                      </div>
                      <Slider
                        value={[selectedElement.borderRadius || 0]}
                        onValueChange={([v]) => handleUpdate({ borderRadius: v })}
                        min={0}
                        max={50}
                        step={1}
                      />
                    </div>
                  )}
                </PropertySection>
              </>
            )}

            {/* Typography (for text) */}
            {selectedElement.type === "text" && (
              <>
                <PropertySection title="Fonte">
                  <Select
                    value={selectedElement.fontFamily || "Inter"}
                    onValueChange={(v) => handleUpdate({ fontFamily: v })}
                  >
                    <SelectTrigger className="h-8 text-xs bg-card border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {FONTS.map((font) => (
                        <SelectItem key={font} value={font} className="text-foreground">
                          {font}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Select
                      value={selectedElement.fontWeight || "400"}
                      onValueChange={(v) => handleUpdate({ fontWeight: v })}
                    >
                      <SelectTrigger className="flex-1 h-8 text-xs bg-card border-border text-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="300" className="text-foreground">Light</SelectItem>
                        <SelectItem value="400" className="text-foreground">Regular</SelectItem>
                        <SelectItem value="500" className="text-foreground">Medium</SelectItem>
                        <SelectItem value="600" className="text-foreground">Semi Bold</SelectItem>
                        <SelectItem value="700" className="text-foreground">Bold</SelectItem>
                        <SelectItem value="800" className="text-foreground">Extra Bold</SelectItem>
                      </SelectContent>
                    </Select>

                    <Input
                      type="number"
                      value={selectedElement.fontSize || 24}
                      onChange={(e) => handleUpdate({ fontSize: Number(e.target.value) })}
                      className="w-20 h-8 text-xs bg-card border-border text-foreground"
                    />
                  </div>

                  <div className="flex gap-1">
                    <Button
                      variant={selectedElement.fontWeight === "700" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ fontWeight: selectedElement.fontWeight === "700" ? "400" : "700" })}
                      className="text-muted-foreground"
                    >
                      <Bold className="size-4" />
                    </Button>
                    <Button
                      variant={selectedElement.fontStyle === "italic" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ fontStyle: selectedElement.fontStyle === "italic" ? "normal" : "italic" })}
                      className="text-muted-foreground"
                    >
                      <Italic className="size-4" />
                    </Button>
                    <Button
                      variant={selectedElement.textDecoration === "underline" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ textDecoration: selectedElement.textDecoration === "underline" ? "none" : "underline" })}
                      className="text-muted-foreground"
                    >
                      <Underline className="size-4" />
                    </Button>
                    <Button
                      variant={selectedElement.textDecoration === "line-through" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ textDecoration: selectedElement.textDecoration === "line-through" ? "none" : "line-through" })}
                      className="text-muted-foreground"
                    >
                      <Strikethrough className="size-4" />
                    </Button>
                  </div>

                  <div className="flex gap-1">
                    <Button
                      variant={selectedElement.textAlign === "left" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ textAlign: "left" })}
                      className="text-muted-foreground"
                    >
                      <AlignLeft className="size-4" />
                    </Button>
                    <Button
                      variant={selectedElement.textAlign === "center" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ textAlign: "center" })}
                      className="text-muted-foreground"
                    >
                      <AlignCenter className="size-4" />
                    </Button>
                    <Button
                      variant={selectedElement.textAlign === "right" ? "default" : "ghost"}
                      size="icon-sm"
                      onClick={() => handleUpdate({ textAlign: "right" })}
                      className="text-muted-foreground"
                    >
                      <AlignRight className="size-4" />
                    </Button>
                  </div>
                </PropertySection>

                <PropertySection title="Cor do Texto">
                  <ColorPicker
                    value={selectedElement.fill || "#FFFFFF"}
                    onChange={(c) => handleUpdate({ fill: c })}
                  />
                </PropertySection>

                <PropertySection title="Espaçamento">
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Espaç. letras:</span>
                      <span>{selectedElement.letterSpacing || 0}</span>
                    </div>
                    <Slider
                      value={[selectedElement.letterSpacing || 0]}
                      onValueChange={([v]) => handleUpdate({ letterSpacing: v })}
                      min={-5}
                      max={20}
                      step={0.5}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Altura linha:</span>
                      <span>{selectedElement.lineHeight || 1.4}</span>
                    </div>
                    <Slider
                      value={[(selectedElement.lineHeight || 1.4) * 10]}
                      onValueChange={([v]) => handleUpdate({ lineHeight: v / 10 })}
                      min={8}
                      max={30}
                      step={1}
                    />
                  </div>
                </PropertySection>
              </>
            )}

            {/* Layers panel */}
            <PropertySection title="Camadas" defaultOpen={false}>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {[...elements]
                  .sort((a, b) => b.zIndex - a.zIndex)
                  .map((el) => (
                    <div
                      key={el.id}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded text-xs transition-colors cursor-pointer",
                        selectedIds.includes(el.id)
                          ? "bg-primary/20 text-foreground"
                          : "text-muted-foreground hover:bg-secondary"
                      )}
                      onClick={() => useBoardStore.getState().selectElement(el.id)}
                    >
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="size-5"
                        onClick={(e) => {
                          e.stopPropagation()
                          updateElement(el.id, { visible: !el.visible })
                        }}
                      >
                        {el.visible ? <Eye className="size-3" /> : <EyeOff className="size-3" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="size-5"
                        onClick={(e) => {
                          e.stopPropagation()
                          updateElement(el.id, { locked: !el.locked })
                        }}
                      >
                        {el.locked ? <Lock className="size-3" /> : <Unlock className="size-3" />}
                      </Button>
                      <span className="flex-1 truncate">
                        {el.type === "text" ? el.text?.slice(0, 20) : `${el.type} ${el.shapeType || ""}`}
                      </span>
                    </div>
                  ))}
              </div>
            </PropertySection>
          </>
        )}
      </ScrollArea>
    </div>
  )
}
