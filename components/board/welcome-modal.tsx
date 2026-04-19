"use client"

import { useBoardStore } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function WelcomeModal() {
  const { showWelcomeModal, setShowWelcomeModal, loadTemplate } = useBoardStore()

  const templates = [
    {
      id: "snake" as const,
      name: "Caminho Serpente",
      description: "Tabuleiro estilo 30 segundos com caminho em cobra",
      preview: (
        <div className="w-full h-full bg-black rounded flex items-center justify-center p-2">
          <div className="flex flex-wrap gap-0.5 justify-center">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-sm ${i % 2 === 0 ? "bg-[#E8B84B]" : "bg-[#4A8FD4]"}`}
              />
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "grid" as const,
      name: "Grade de Casas",
      description: "Grade 6x6 para jogos de trivia ou estratégia",
      preview: (
        <div className="w-full h-full bg-white rounded flex items-center justify-center p-2">
          <div className="grid grid-cols-4 gap-0.5">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 bg-gray-200 border border-gray-300 rounded-sm"
              />
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "blank" as const,
      name: "Em Branco",
      description: "Comece do zero com uma tela vazia",
      preview: (
        <div className="w-full h-full bg-white rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
          <span className="text-gray-400 text-2xl">+</span>
        </div>
      ),
    },
  ]

  const handleSelectTemplate = (templateId: "snake" | "grid" | "blank") => {
    loadTemplate(templateId)
    setShowWelcomeModal(false)
  }

  return (
    <Dialog open={showWelcomeModal} onOpenChange={setShowWelcomeModal}>
      <DialogContent className="bg-card border-border max-w-2xl" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground text-center">
            Bem-vindo ao BoardCraft
          </DialogTitle>
          <p className="text-center text-muted-foreground mt-2">
            Crie jogos de tabuleiro profissionais para impressão
          </p>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-4 mt-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group cursor-pointer"
              onClick={() => handleSelectTemplate(template.id)}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border-2 border-border group-hover:border-primary transition-colors">
                {template.preview}
              </div>
              <h3 className="mt-3 font-medium text-foreground text-center">
                {template.name}
              </h3>
              <p className="text-xs text-muted-foreground text-center mt-1">
                {template.description}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 border-border text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
              >
                {template.id === "blank" ? "Começar do zero" : "Usar este modelo"}
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
