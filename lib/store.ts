"use client"

import { create } from "zustand"
import { v4 as uuidv4 } from "uuid"

// Canvas size presets (in mm)
export const CANVAS_PRESETS = {
  "a3-landscape": { width: 420, height: 297, label: "A3 Landscape" },
  "a4-landscape": { width: 297, height: 210, label: "A4 Landscape" },
  "a3-portrait": { width: 297, height: 420, label: "A3 Portrait" },
  "a4-portrait": { width: 210, height: 297, label: "A4 Portrait" },
  "square": { width: 800, height: 800, label: "Square 800×800", isPixels: true },
}

// MM to pixels conversion (assuming 96 DPI for screen)
export const MM_TO_PX = 3.7795275591

export type Tool = 
  | "select" 
  | "pan" 
  | "zoom-in" 
  | "zoom-out"
  | "rect" 
  | "circle" 
  | "hex" 
  | "triangle"
  | "diamond"
  | "star"
  | "line"
  | "curve"
  | "arc"
  | "rounded-rect"
  | "pentagon"
  | "cross"
  | "text"
  | "path"
  | "icon"
  // Novas ferramentas avançadas
  | "snake-path"       // Caminho serpente sin/cos
  | "bezier"           // Curva de Bézier editável
  | "spiral"           // Espiral
  | "zigzag"           // Zig-zag
  | "wave"             // Onda
  | "circle-path"      // Caminho circular

export type PathStyle = "snake" | "zigzag" | "spiral" | "circular" | "wave" | "custom"

export type TileShape = "square" | "circle" | "hexagon" | "diamond"

export interface PathConfig {
  tileShape: TileShape
  tileSize: number
  tileGap: number
  colorA: string
  colorB: string
  colorPattern: "alternating" | "random" | "only-a" | "only-b"
  showBorder: boolean
  borderColor: string
  borderWidth: number
  borderOffset: number
  tileCount: number
  showIcons: boolean
}

export interface BoardElement {
  id: string
  type: "shape" | "text" | "icon" | "path" | "image"
  x: number
  y: number
  width: number
  height: number
  rotation: number
  locked: boolean
  visible: boolean
  zIndex: number
  // Shape properties
  shapeType?: string
  fill?: string
  stroke?: string
  strokeWidth?: number
  borderRadius?: number
  // Text properties
  text?: string
  fontSize?: number
  fontFamily?: string
  fontWeight?: string
  fontStyle?: string
  textAlign?: "left" | "center" | "right"
  textDecoration?: string
  letterSpacing?: number
  lineHeight?: number
  // Icon properties
  iconId?: string
  iconColor?: string
  iconBackground?: string
  iconBackgroundRadius?: number
  // Path properties
  pathPoints?: { x: number; y: number; controlX?: number; controlY?: number }[]
  pathConfig?: PathConfig
  // Image properties
  imageUrl?: string
  // Special tile properties
  specialTiles?: { index: number; label: string; color?: string }[]
}

export interface BoardState {
  // Document
  fileName: string
  canvasPreset: keyof typeof CANVAS_PRESETS
  customWidth: number
  customHeight: number
  backgroundColor: string
  backgroundImage: string | null
  
  // Elements
  elements: BoardElement[]
  selectedIds: string[]
  
  // Tool state
  activeTool: Tool
  pathConfig: PathConfig
  
  // View state
  zoom: number
  panX: number
  panY: number
  showGrid: boolean
  snapToGrid: boolean
  gridSize: number
  
  // History
  history: BoardElement[][]
  historyIndex: number
  
  // UI state
  showWelcomeModal: boolean
  lastSaved: Date | null
}

interface BoardActions {
  // Document actions
  setFileName: (name: string) => void
  setCanvasPreset: (preset: keyof typeof CANVAS_PRESETS) => void
  setCustomSize: (width: number, height: number) => void
  setBackgroundColor: (color: string) => void
  setBackgroundImage: (url: string | null) => void
  
  // Element actions
  addElement: (element: Omit<BoardElement, "id" | "zIndex">) => string
  updateElement: (id: string, updates: Partial<BoardElement>) => void
  removeElement: (id: string) => void
  duplicateElement: (id: string) => void
  
  // Selection
  selectElement: (id: string, addToSelection?: boolean) => void
  deselectAll: () => void
  selectAll: () => void
  
  // Z-order
  bringToFront: (id: string) => void
  sendToBack: (id: string) => void
  bringForward: (id: string) => void
  sendBackward: (id: string) => void
  
  // Tool actions
  setActiveTool: (tool: Tool) => void
  setPathConfig: (config: Partial<PathConfig>) => void
  
  // View actions
  setZoom: (zoom: number) => void
  setPan: (x: number, y: number) => void
  toggleGrid: () => void
  toggleSnap: () => void
  fitToScreen: () => void
  resetZoom: () => void
  
  // History
  undo: () => void
  redo: () => void
  saveToHistory: () => void
  
  // Persistence
  saveToLocalStorage: () => void
  loadFromLocalStorage: () => void
  
  // Templates
  loadTemplate: (template: "snake" | "grid" | "blank") => void
  setShowWelcomeModal: (show: boolean) => void
  
  // Canvas dimensions helper
  getCanvasDimensions: () => { width: number; height: number }
}

const DEFAULT_PATH_CONFIG: PathConfig = {
  tileShape: "square",
  tileSize: 80,
  tileGap: 10,
  colorA: "#E8B84B",
  colorB: "#4A8FD4",
  colorPattern: "alternating",
  showBorder: true,
  borderColor: "#FFFFFF",
  borderWidth: 4,
  borderOffset: 5,
  tileCount: 40,
  showIcons: false,
}

const initialState: BoardState = {
  fileName: "Meu Tabuleiro",
  canvasPreset: "a3-landscape",
  customWidth: 420,
  customHeight: 297,
  backgroundColor: "#000000",
  backgroundImage: null,
  elements: [],
  selectedIds: [],
  activeTool: "select",
  pathConfig: DEFAULT_PATH_CONFIG,
  zoom: 0.5,
  panX: 0,
  panY: 0,
  showGrid: true,
  snapToGrid: true,
  gridSize: 20,
  history: [],
  historyIndex: -1,
  showWelcomeModal: true,
  lastSaved: null,
}

export const useBoardStore = create<BoardState & BoardActions>((set, get) => ({
  ...initialState,
  
  // Document actions
  setFileName: (name) => set({ fileName: name }),
  
  setCanvasPreset: (preset) => set({ canvasPreset: preset }),
  
  setCustomSize: (width, height) => set({ customWidth: width, customHeight: height }),
  
  setBackgroundColor: (color) => set({ backgroundColor: color }),
  
  setBackgroundImage: (url) => set({ backgroundImage: url }),
  
  // Element actions
  addElement: (element) => {
    const id = uuidv4()
    const { elements } = get()
    const maxZIndex = elements.length > 0 ? Math.max(...elements.map(e => e.zIndex)) : 0
    const newElement: BoardElement = {
      ...element,
      id,
      zIndex: maxZIndex + 1,
    }
    set({ elements: [...elements, newElement] })
    get().saveToHistory()
    return id
  },
  
  updateElement: (id, updates) => {
    set(state => ({
      elements: state.elements.map(el =>
        el.id === id ? { ...el, ...updates } : el
      ),
    }))
  },
  
  removeElement: (id) => {
    set(state => ({
      elements: state.elements.filter(el => el.id !== id),
      selectedIds: state.selectedIds.filter(sid => sid !== id),
    }))
    get().saveToHistory()
  },
  
  duplicateElement: (id) => {
    const { elements, addElement } = get()
    const element = elements.find(el => el.id === id)
    if (element) {
      const { id: _, zIndex: __, ...rest } = element
      addElement({
        ...rest,
        x: rest.x + 20,
        y: rest.y + 20,
      })
    }
  },
  
  // Selection
  selectElement: (id, addToSelection = false) => {
    set(state => ({
      selectedIds: addToSelection
        ? state.selectedIds.includes(id)
          ? state.selectedIds.filter(sid => sid !== id)
          : [...state.selectedIds, id]
        : [id],
    }))
  },
  
  deselectAll: () => set({ selectedIds: [] }),
  
  selectAll: () => set(state => ({
    selectedIds: state.elements.filter(el => !el.locked).map(el => el.id),
  })),
  
  // Z-order
  bringToFront: (id) => {
    const { elements } = get()
    const maxZIndex = Math.max(...elements.map(e => e.zIndex))
    set(state => ({
      elements: state.elements.map(el =>
        el.id === id ? { ...el, zIndex: maxZIndex + 1 } : el
      ),
    }))
  },
  
  sendToBack: (id) => {
    const { elements } = get()
    const minZIndex = Math.min(...elements.map(e => e.zIndex))
    set(state => ({
      elements: state.elements.map(el =>
        el.id === id ? { ...el, zIndex: minZIndex - 1 } : el
      ),
    }))
  },
  
  bringForward: (id) => {
    set(state => ({
      elements: state.elements.map(el =>
        el.id === id ? { ...el, zIndex: el.zIndex + 1 } : el
      ),
    }))
  },
  
  sendBackward: (id) => {
    set(state => ({
      elements: state.elements.map(el =>
        el.id === id ? { ...el, zIndex: el.zIndex - 1 } : el
      ),
    }))
  },
  
  // Tool actions
  setActiveTool: (tool) => set({ activeTool: tool }),
  
  setPathConfig: (config) => set(state => ({
    pathConfig: { ...state.pathConfig, ...config },
  })),
  
  // View actions
  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(3, zoom)) }),
  
  setPan: (x, y) => set({ panX: x, panY: y }),
  
  toggleGrid: () => set(state => ({ showGrid: !state.showGrid })),
  
  toggleSnap: () => set(state => ({ snapToGrid: !state.snapToGrid })),
  
  fitToScreen: () => {
    // Will be calculated based on viewport
    set({ zoom: 0.5, panX: 0, panY: 0 })
  },
  
  resetZoom: () => set({ zoom: 1 }),
  
  // History
  undo: () => {
    const { historyIndex, history } = get()
    if (historyIndex > 0) {
      set({
        historyIndex: historyIndex - 1,
        elements: history[historyIndex - 1],
      })
    }
  },
  
  redo: () => {
    const { historyIndex, history } = get()
    if (historyIndex < history.length - 1) {
      set({
        historyIndex: historyIndex + 1,
        elements: history[historyIndex + 1],
      })
    }
  },
  
  saveToHistory: () => {
    const { elements, history, historyIndex } = get()
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push([...elements])
    // Keep max 50 states
    if (newHistory.length > 50) {
      newHistory.shift()
    }
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    })
  },
  
  // Persistence
  saveToLocalStorage: () => {
    const state = get()
    const saveData = {
      fileName: state.fileName,
      canvasPreset: state.canvasPreset,
      customWidth: state.customWidth,
      customHeight: state.customHeight,
      backgroundColor: state.backgroundColor,
      backgroundImage: state.backgroundImage,
      elements: state.elements,
      pathConfig: state.pathConfig,
    }
    localStorage.setItem("boardcraft-save", JSON.stringify(saveData))
    set({ lastSaved: new Date() })
  },
  
  loadFromLocalStorage: () => {
    try {
      const saved = localStorage.getItem("boardcraft-save")
      if (saved) {
        const data = JSON.parse(saved)
        set({
          ...data,
          showWelcomeModal: false,
          history: [data.elements || []],
          historyIndex: 0,
        })
      }
    } catch (e) {
      console.error("Failed to load from localStorage", e)
    }
  },
  
  // Templates
  loadTemplate: (template) => {
    const { getCanvasDimensions } = get()
    const { width, height } = getCanvasDimensions()
    
    let elements: BoardElement[] = []
    let backgroundColor = "#000000"
    
    if (template === "snake") {
      backgroundColor = "#000000"
      
      // Create snake path with tiles
      const tileSize = 70
      const gap = 8
      const margin = 60
      const tilesPerRow = Math.floor((width - margin * 2) / (tileSize + gap))
      const rows = 6
      const tiles: BoardElement[] = []
      
      let tileIndex = 0
      for (let row = 0; row < rows; row++) {
        const isReversed = row % 2 === 1
        for (let col = 0; col < tilesPerRow; col++) {
          const actualCol = isReversed ? tilesPerRow - 1 - col : col
          const x = margin + actualCol * (tileSize + gap)
          const y = height - margin - (row + 1) * (tileSize + gap)
          
          const isColorA = tileIndex % 2 === 0
          
          tiles.push({
            id: uuidv4(),
            type: "shape",
            shapeType: "rounded-rect",
            x,
            y,
            width: tileSize,
            height: tileSize,
            rotation: 0,
            locked: false,
            visible: true,
            zIndex: tileIndex + 1,
            fill: isColorA ? "#E8B84B" : "#4A8FD4",
            stroke: "#FFFFFF",
            strokeWidth: 3,
            borderRadius: 8,
          })
          
          tileIndex++
        }
      }
      
      // Add START label
      tiles[0] = {
        ...tiles[0],
        fill: "#30D158",
      }
      
      // Add title text
      const titleElement: BoardElement = {
        id: uuidv4(),
        type: "text",
        x: width / 2 - 200,
        y: height / 2 - 40,
        width: 400,
        height: 80,
        rotation: -15,
        locked: false,
        visible: true,
        zIndex: 1000,
        text: "30 SEGUNDOS",
        fontSize: 64,
        fontFamily: "Inter",
        fontWeight: "800",
        textAlign: "center",
        fill: "#FFFFFF",
      }
      
      elements = [...tiles, titleElement]
    } else if (template === "grid") {
      backgroundColor = "#FFFFFF"
      const gridSize = 6
      const tileSize = 80
      const gap = 4
      const startX = (width - gridSize * (tileSize + gap)) / 2
      const startY = (height - gridSize * (tileSize + gap)) / 2
      
      for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
          elements.push({
            id: uuidv4(),
            type: "shape",
            shapeType: "rect",
            x: startX + col * (tileSize + gap),
            y: startY + row * (tileSize + gap),
            width: tileSize,
            height: tileSize,
            rotation: 0,
            locked: false,
            visible: true,
            zIndex: row * gridSize + col + 1,
            fill: "#F0F0F0",
            stroke: "#333333",
            strokeWidth: 2,
            borderRadius: 0,
          })
        }
      }
    }
    
    set({
      elements,
      backgroundColor,
      selectedIds: [],
      showWelcomeModal: false,
      history: [elements],
      historyIndex: 0,
    })
  },
  
  setShowWelcomeModal: (show) => set({ showWelcomeModal: show }),
  
  getCanvasDimensions: () => {
    const { canvasPreset, customWidth, customHeight } = get()
    const preset = CANVAS_PRESETS[canvasPreset]
    
    if (canvasPreset === "square" || preset.isPixels) {
      return { width: preset.width, height: preset.height }
    }
    
    return {
      width: preset.width * MM_TO_PX,
      height: preset.height * MM_TO_PX,
    }
  },
}))
