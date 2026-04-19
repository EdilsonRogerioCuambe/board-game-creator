"use client"

import { useState } from "react"
import { useBoardStore, Tool, TileShape } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ICONS, ICON_CATEGORIES, getIconsByCategory, searchIcons } from "@/lib/icons"
import {
  MousePointer2,
  Hand,
  ZoomIn,
  ZoomOut,
  Square,
  Circle,
  Hexagon,
  Triangle,
  Diamond,
  Star,
  Minus,
  Spline,
  ChevronDown,
  ChevronRight,
  Type,
  Dice5,
  Upload,
  Palette,
  Pentagon,
  Plus,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ToolButtonProps {
  tool: Tool
  icon: React.ReactNode
  label: string
  shortcut?: string
}

function ToolButton({ tool, icon, label, shortcut }: ToolButtonProps) {
  const { activeTool, setActiveTool } = useBoardStore()
  const isActive = activeTool === tool

  return (
    <button
      onClick={() => setActiveTool(tool)}
      title={`${label}${shortcut ? ` (${shortcut})` : ""}`}
      className={cn(
        "flex flex-col items-center justify-center p-2 rounded-md transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      )}
    >
      {icon}
    </button>
  )
}

interface CollapsibleSectionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

function CollapsibleSection({ title, children, defaultOpen = true }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2 px-3 text-[11px] uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      >
        {title}
        {isOpen ? <ChevronDown className="size-3" /> : <ChevronRight className="size-3" />}
      </button>
      {isOpen && <div className="px-3 pb-3">{children}</div>}
    </div>
  )
}

function ColorPicker({ value, onChange }: { value: string; onChange: (color: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent"
      />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 h-7 text-xs bg-card border-border text-foreground font-mono uppercase"
      />
    </div>
  )
}

export function LeftPanel() {
  const { 
    activeTool, 
    setActiveTool, 
    pathConfig, 
    setPathConfig,
    backgroundColor,
    setBackgroundColor,
  } = useBoardStore()
  
  const [iconSearch, setIconSearch] = useState("")
  const [iconCategory, setIconCategory] = useState("all")
  const [drawingPath, setDrawingPath] = useState(false)

  const filteredIcons = iconSearch 
    ? searchIcons(iconSearch)
    : getIconsByCategory(iconCategory)

  const SHAPE_TOOLS: { tool: Tool; icon: React.ReactNode; label: string }[] = [
    { tool: "rect", icon: <Square className="size-4" />, label: "Retângulo" },
    { tool: "circle", icon: <Circle className="size-4" />, label: "Círculo" },
    { tool: "hex", icon: <Hexagon className="size-4" />, label: "Hexágono" },
    { tool: "triangle", icon: <Triangle className="size-4" />, label: "Triângulo" },
    { tool: "diamond", icon: <Diamond className="size-4" />, label: "Diamante" },
    { tool: "star", icon: <Star className="size-4" />, label: "Estrela" },
    { tool: "line", icon: <Minus className="size-4" />, label: "Linha" },
    { tool: "curve", icon: <Spline className="size-4" />, label: "Curva" },
    { tool: "rounded-rect", icon: <Square className="size-4 rounded" />, label: "Retângulo Arredondado" },
    { tool: "pentagon", icon: <Pentagon className="size-4" />, label: "Pentágono" },
    { tool: "cross", icon: <Plus className="size-4" />, label: "Cruz" },
  ]

  const TILE_SHAPES: { value: TileShape; icon: React.ReactNode; label: string }[] = [
    { value: "square", icon: <Square className="size-4" />, label: "Quadrado" },
    { value: "circle", icon: <Circle className="size-4" />, label: "Círculo" },
    { value: "hexagon", icon: <Hexagon className="size-4" />, label: "Hexágono" },
    { value: "diamond", icon: <Diamond className="size-4" />, label: "Losango" },
  ]

  return (
    <div className="w-[220px] bg-card border-r border-border flex flex-col h-full">
      <div className="p-3 border-b border-border">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">Ferramentas</span>
      </div>

      <ScrollArea className="flex-1">
        <CollapsibleSection title="Seleção & Básicos">
          <div className="grid grid-cols-4 gap-1">
            <ToolButton tool="select" icon={<MousePointer2 className="size-4" />} label="Selecionar" shortcut="V" />
            <ToolButton tool="pan" icon={<Hand className="size-4" />} label="Mover" shortcut="H" />
            <ToolButton tool="zoom-in" icon={<ZoomIn className="size-4" />} label="Zoom +" />
            <ToolButton tool="zoom-out" icon={<ZoomOut className="size-4" />} label="Zoom -" />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Formas">
          <div className="grid grid-cols-4 gap-1">
            {SHAPE_TOOLS.map(({ tool, icon, label }) => (
              <ToolButton key={tool} tool={tool} icon={icon} label={label} />
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Caminho do Jogo">
          <div className="space-y-3">
            <Button
              onClick={() => {
                setActiveTool("path")
                setDrawingPath(true)
              }}
              className={cn(
                "w-full justify-start gap-2",
                activeTool === "path" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              )}
              size="sm"
            >
              <Dice5 className="size-4" />
              Desenhar Caminho
            </Button>

            {activeTool === "path" && (
              <div className="space-y-4 pt-2">
                <div>
                  <span className="text-xs text-muted-foreground mb-2 block">Forma da casa:</span>
                  <div className="grid grid-cols-4 gap-1">
                    {TILE_SHAPES.map(({ value, icon, label }) => (
                      <button
                        key={value}
                        onClick={() => setPathConfig({ tileShape: value })}
                        title={label}
                        className={cn(
                          "flex items-center justify-center p-2 rounded-md transition-colors",
                          pathConfig.tileShape === value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Tamanho:</span>
                    <span>{pathConfig.tileSize}px</span>
                  </div>
                  <Slider
                    value={[pathConfig.tileSize]}
                    onValueChange={([v]) => setPathConfig({ tileSize: v })}
                    min={40}
                    max={150}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Espaço:</span>
                    <span>{pathConfig.tileGap}px</span>
                  </div>
                  <Slider
                    value={[pathConfig.tileGap]}
                    onValueChange={([v]) => setPathConfig({ tileGap: v })}
                    min={0}
                    max={30}
                    step={2}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground">Cores alternadas:</span>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-10">Cor A:</span>
                      <ColorPicker 
                        value={pathConfig.colorA} 
                        onChange={(c) => setPathConfig({ colorA: c })} 
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-10">Cor B:</span>
                      <ColorPicker 
                        value={pathConfig.colorB} 
                        onChange={(c) => setPathConfig({ colorB: c })} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="showBorder"
                      checked={pathConfig.showBorder}
                      onCheckedChange={(checked) => setPathConfig({ showBorder: !!checked })}
                    />
                    <label htmlFor="showBorder" className="text-xs text-foreground">
                      Mostrar borda
                    </label>
                  </div>
                  
                  {pathConfig.showBorder && (
                    <div className="pl-5 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-10">Cor:</span>
                        <ColorPicker 
                          value={pathConfig.borderColor} 
                          onChange={(c) => setPathConfig({ borderColor: c })} 
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>Espessura:</span>
                          <span>{pathConfig.borderWidth}px</span>
                        </div>
                        <Slider
                          value={[pathConfig.borderWidth]}
                          onValueChange={([v]) => setPathConfig({ borderWidth: v })}
                          min={1}
                          max={8}
                          step={0.5}
                          className="w-full"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-border text-foreground"
                  onClick={() => setDrawingPath(false)}
                >
                  Terminar Caminho
                </Button>
              </div>
            )}
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Texto">
          <Button
            onClick={() => setActiveTool("text")}
            className={cn(
              "w-full justify-start gap-2",
              activeTool === "text" 
                ? "bg-primary text-primary-foreground" 
                : "bg-secondary text-foreground hover:bg-secondary/80"
            )}
            size="sm"
          >
            <Type className="size-4" />
            Adicionar Texto
          </Button>
          
          <div className="grid grid-cols-2 gap-1 mt-2">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground justify-start">
              Título Grande
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground justify-start">
              Subtítulo
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground justify-start">
              Corpo
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground justify-start">
              Rótulo
            </Button>
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Ícones & Imagens">
          <Tabs defaultValue="icons" className="w-full">
            <TabsList className="w-full bg-secondary h-8">
              <TabsTrigger value="icons" className="flex-1 text-xs">Ícones</TabsTrigger>
              <TabsTrigger value="images" className="flex-1 text-xs">Imagens</TabsTrigger>
            </TabsList>
            
            <TabsContent value="icons" className="mt-2 space-y-2">
              <Input
                placeholder="Buscar ícone..."
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                className="h-7 text-xs bg-card border-border text-foreground"
              />
              
              <div className="flex gap-1 overflow-x-auto pb-1">
                {ICON_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setIconCategory(cat.id)
                      setIconSearch("")
                    }}
                    className={cn(
                      "px-2 py-1 text-[10px] rounded whitespace-nowrap transition-colors",
                      iconCategory === cat.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-1 max-h-48 overflow-y-auto">
                {filteredIcons.slice(0, 40).map((icon) => (
                  <button
                    key={icon.id}
                    onClick={() => setActiveTool("icon")}
                    title={icon.name}
                    className="flex items-center justify-center p-2 rounded bg-secondary hover:bg-muted transition-colors aspect-square"
                  >
                    <svg 
                      viewBox="0 0 24 24" 
                      className="size-6 text-foreground"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={icon.path} />
                    </svg>
                  </button>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="images" className="mt-2">
              <div className="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-muted-foreground transition-colors">
                <Upload className="size-8 text-muted-foreground" />
                <span className="text-xs text-muted-foreground text-center">
                  Arraste uma imagem aqui<br />ou clique para selecionar
                </span>
              </div>
            </TabsContent>
          </Tabs>
        </CollapsibleSection>

        <CollapsibleSection title="Fundo">
          <div className="space-y-3">
            <div>
              <span className="text-xs text-muted-foreground mb-2 block">Cor de fundo:</span>
              <ColorPicker value={backgroundColor} onChange={setBackgroundColor} />
            </div>
            
            <div>
              <span className="text-xs text-muted-foreground mb-2 block">Predefinições:</span>
              <div className="flex gap-1">
                {[
                  { color: "#000000", label: "Preto" },
                  { color: "#FFFFFF", label: "Branco" },
                  { color: "#F5F5DC", label: "Creme" },
                  { color: "#1a1a2e", label: "Navy" },
                ].map(({ color, label }) => (
                  <button
                    key={color}
                    onClick={() => setBackgroundColor(color)}
                    title={label}
                    className={cn(
                      "w-8 h-8 rounded border transition-all",
                      backgroundColor === color 
                        ? "border-primary ring-2 ring-primary/50" 
                        : "border-border hover:border-muted-foreground"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>
      </ScrollArea>
    </div>
  )
}
