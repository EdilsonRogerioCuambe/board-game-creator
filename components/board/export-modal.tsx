"use client"

import { useState } from "react"
import { useBoardStore, CANVAS_PRESETS } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Download, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ExportModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  canvasRef: React.RefObject<SVGSVGElement | null>
}

export function ExportModal({ open, onOpenChange, canvasRef }: ExportModalProps) {
  const { canvasPreset, fileName } = useBoardStore()
  
  const [format, setFormat] = useState<"pdf" | "png" | "svg">("pdf")
  const [paperSize, setPaperSize] = useState(canvasPreset)
  const [resolution, setResolution] = useState<150 | 300 | 600>(300)
  const [includeBleed, setIncludeBleed] = useState(true)
  const [safeMargin, setSafeMargin] = useState(true)
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)
    
    try {
      // Get the SVG content
      const svgElement = document.querySelector('.canvas-svg-export')
      if (!svgElement) {
        console.error("Canvas SVG not found")
        return
      }

      if (format === "svg") {
        // Export as SVG
        const svgData = new XMLSerializer().serializeToString(svgElement)
        const blob = new Blob([svgData], { type: "image/svg+xml" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `${fileName}.svg`
        a.click()
        URL.revokeObjectURL(url)
      } else if (format === "png") {
        // Export as PNG
        const svgData = new XMLSerializer().serializeToString(svgElement)
        const canvas = document.createElement("canvas")
        const preset = CANVAS_PRESETS[paperSize]
        const scale = resolution / 96 // Base DPI
        
        canvas.width = (preset.isPixels ? preset.width : preset.width * 3.7795275591) * scale
        canvas.height = (preset.isPixels ? preset.height : preset.height * 3.7795275591) * scale
        
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        
        const img = new Image()
        img.onload = () => {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          canvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob)
              const a = document.createElement("a")
              a.href = url
              a.download = `${fileName}.png`
              a.click()
              URL.revokeObjectURL(url)
            }
          }, "image/png")
        }
        img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)))
      } else {
        // Export as PDF using jsPDF
        const { jsPDF } = await import("jspdf")
        
        const preset = CANVAS_PRESETS[paperSize]
        const isLandscape = preset.width > preset.height
        const orientation = isLandscape ? "landscape" : "portrait"
        
        const doc = new jsPDF({
          orientation,
          unit: "mm",
          format: paperSize.includes("a3") ? "a3" : "a4",
        })

        // Convert SVG to canvas then to image
        const svgData = new XMLSerializer().serializeToString(svgElement)
        const canvas = document.createElement("canvas")
        const scale = resolution / 96
        
        canvas.width = (preset.isPixels ? preset.width : preset.width * 3.7795275591) * scale
        canvas.height = (preset.isPixels ? preset.height : preset.height * 3.7795275591) * scale
        
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        
        const img = new Image()
        await new Promise<void>((resolve) => {
          img.onload = () => {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
            resolve()
          }
          img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)))
        })

        const imgData = canvas.toDataURL("image/png")
        doc.addImage(
          imgData, 
          "PNG", 
          0, 
          0, 
          preset.isPixels ? preset.width * 0.264583 : preset.width, 
          preset.isPixels ? preset.height * 0.264583 : preset.height
        )
        
        doc.save(`${fileName}.pdf`)
      }
    } catch (error) {
      console.error("Export error:", error)
    } finally {
      setIsExporting(false)
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">
            Exportar Tabuleiro
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Format */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Formato</h4>
            <div className="space-y-2">
              {[
                { value: "pdf", label: "PDF (impressão)" },
                { value: "png", label: "PNG (digital)" },
                { value: "svg", label: "SVG (vetorial)" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                    format === opt.value
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-muted-foreground"
                  )}
                >
                  <input
                    type="radio"
                    name="format"
                    value={opt.value}
                    checked={format === opt.value}
                    onChange={() => setFormat(opt.value as "pdf" | "png" | "svg")}
                    className="accent-primary"
                  />
                  <span className="text-sm text-foreground">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Paper size */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Tamanho do Papel</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(CANVAS_PRESETS).map(([key, preset]) => (
                <label
                  key={key}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors text-xs",
                    paperSize === key
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-muted-foreground"
                  )}
                >
                  <input
                    type="radio"
                    name="paperSize"
                    value={key}
                    checked={paperSize === key}
                    onChange={() => setPaperSize(key as keyof typeof CANVAS_PRESETS)}
                    className="accent-primary"
                  />
                  <span className="text-foreground">{preset.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Resolution */}
          {format !== "svg" && (
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Resolução</h4>
              <div className="space-y-2">
                {[
                  { value: 150, label: "150 dpi (rascunho)" },
                  { value: 300, label: "300 dpi (impressão)" },
                  { value: 600, label: "600 dpi (alta qualidade)" },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={cn(
                      "flex items-center gap-3 p-2 rounded-lg border cursor-pointer transition-colors",
                      resolution === opt.value
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-muted-foreground"
                    )}
                  >
                    <input
                      type="radio"
                      name="resolution"
                      value={opt.value}
                      checked={resolution === opt.value}
                      onChange={() => setResolution(opt.value as 150 | 300 | 600)}
                      className="accent-primary"
                    />
                    <span className="text-sm text-foreground">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Options */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox
                id="bleed"
                checked={includeBleed}
                onCheckedChange={(checked) => setIncludeBleed(!!checked)}
              />
              <label htmlFor="bleed" className="text-sm text-foreground">
                Incluir marcas de corte
              </label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="margin"
                checked={safeMargin}
                onCheckedChange={(checked) => setSafeMargin(!!checked)}
              />
              <label htmlFor="margin" className="text-sm text-foreground">
                Margem de segurança 10mm
              </label>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-border text-foreground"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleExport}
            disabled={isExporting}
            className="bg-primary text-primary-foreground"
          >
            {isExporting ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Exportando...
              </>
            ) : (
              <>
                <Download className="size-4 mr-2" />
                Exportar
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
