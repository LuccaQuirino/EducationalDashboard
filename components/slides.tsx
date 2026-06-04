"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Activity, ShieldCheck, Hand, Droplets, AlertTriangle, Pencil, Check, X, Plus, Trash2 } from "lucide-react"

export interface SlideData {
  id: number
  title: string
  subtitle?: string
  content: string[]
  authors?: string
  isTitle?: boolean
}

interface SlideProps {
  currentSlide: number
  setCurrentSlide: (slide: number) => void
  isAdmin: boolean
  slidesData: SlideData[]
  setSlidesData: (slides: SlideData[]) => void
}

const slideIcons = [Activity, ShieldCheck, Hand, Droplets, AlertTriangle]

export function Slides({ currentSlide, setCurrentSlide, isAdmin, slidesData, setSlidesData }: SlideProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editingSlide, setEditingSlide] = useState<SlideData | null>(null)

  const slide = slidesData[currentSlide]
  const Icon = slideIcons[currentSlide % slideIcons.length]

  const handleEdit = () => {
    setEditingSlide({ ...slide })
    setIsEditing(true)
  }

  const handleAddSlide = () => {
    const newSlide: SlideData = {
      id: Date.now(),
      title: "Nueva Diapositiva",
      subtitle: "Subtitulo de la diapositiva",
      content: ["Primer punto", "Segundo punto", "Tercer punto"],
    }
    setSlidesData([...slidesData, newSlide])
    setCurrentSlide(slidesData.length)
  }

  const handleDeleteSlide = () => {
    if (slidesData.length <= 1) return
    const newSlides = slidesData.filter((_, index) => index !== currentSlide)
    setSlidesData(newSlides)
    if (currentSlide >= newSlides.length) {
      setCurrentSlide(newSlides.length - 1)
    }
    setIsEditing(false)
    setEditingSlide(null)
  }

  const handleSave = () => {
    if (editingSlide) {
      const newSlides = [...slidesData]
      newSlides[currentSlide] = editingSlide
      setSlidesData(newSlides)
      setIsEditing(false)
      setEditingSlide(null)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditingSlide(null)
  }

  const handleContentChange = (index: number, value: string) => {
    if (editingSlide) {
      const newContent = [...editingSlide.content]
      newContent[index] = value
      setEditingSlide({ ...editingSlide, content: newContent })
    }
  }

  const handleAddContent = () => {
    if (editingSlide) {
      setEditingSlide({
        ...editingSlide,
        content: [...editingSlide.content, "Nuevo punto"],
      })
    }
  }

  const handleRemoveContent = (index: number) => {
    if (editingSlide && editingSlide.content.length > 1) {
      const newContent = editingSlide.content.filter((_, i) => i !== index)
      setEditingSlide({ ...editingSlide, content: newContent })
    }
  }

  // Title slide (premium design)
  if (slide.isTitle) {
    return (
      <div className="flex h-full flex-col">
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-8">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative z-10 w-full max-w-3xl text-center">
            {/* Admin buttons */}
            {isAdmin && !isEditing && (
              <div className="absolute -top-4 right-0 flex items-center gap-2">
                <button
                  onClick={handleAddSlide}
                  className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/80"
                >
                  <Plus className="h-4 w-4" />
                  Nueva Diapositiva
                </button>
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground shadow-lg transition-all hover:bg-accent/80"
                >
                  <Pencil className="h-4 w-4" />
                  Editar
                </button>
              </div>
            )}

            {/* Icon */}
            <div className="mb-8 flex justify-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-primary shadow-xl shadow-primary/20 sm:h-28 sm:w-28">
                <Activity className="h-12 w-12 text-primary-foreground sm:h-14 sm:w-14" />
              </div>
            </div>

            {/* Title */}
            {isEditing && editingSlide ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editingSlide.title}
                  onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-center text-2xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary sm:text-3xl"
                />
                <input
                  type="text"
                  value={editingSlide.subtitle || ""}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-center text-lg text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Subtitulo"
                />
                <input
                  type="text"
                  value={editingSlide.authors || ""}
                  onChange={(e) => setEditingSlide({ ...editingSlide, authors: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-center text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Autores"
                />
                <div className="flex justify-center gap-2 pt-4">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
                  >
                    <Check className="h-4 w-4" />
                    Guardar
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
                  >
                    <X className="h-4 w-4" />
                    Cancelar
                  </button>
                  {slidesData.length > 1 && (
                    <button
                      onClick={handleDeleteSlide}
                      className="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-destructive/80"
                    >
                      <Trash2 className="h-4 w-4" />
                      Eliminar
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <h1 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="mb-8 text-lg text-muted-foreground sm:text-xl">{slide.subtitle}</p>
                )}

                {/* Decorative line */}
                <div className="mx-auto mb-8 h-1 w-24 rounded-full bg-gradient-to-r from-primary to-accent" />

                {/* Authors */}
                <div className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm">
                  <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Integrantes
                  </p>
                  <p className="text-xl font-semibold text-foreground sm:text-2xl">{slide.authors}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between border-t border-border bg-card/50 px-4 py-4 sm:px-8">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

<div className="flex gap-2">
            {slidesData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 bg-primary"
                    : "bg-border hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide(Math.min(slidesData.length - 1, currentSlide + 1))}
            disabled={currentSlide === slidesData.length - 1}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    )
  }

  // Regular content slides
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8">
        <div className="relative w-full max-w-3xl">
          {/* Admin buttons */}
          {isAdmin && !isEditing && (
            <div className="absolute -top-2 right-0 flex items-center gap-2">
              <button
                onClick={handleAddSlide}
                className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/80"
              >
                <Plus className="h-4 w-4" />
                Nueva Diapositiva
              </button>
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground shadow-lg transition-all hover:bg-accent/80"
              >
                <Pencil className="h-4 w-4" />
                Editar
              </button>
            </div>
          )}

          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 sm:h-20 sm:w-20">
              <Icon className="h-8 w-8 text-primary sm:h-10 sm:w-10" />
            </div>
          </div>

          {isEditing && editingSlide ? (
            <div className="space-y-4">
              <input
                type="text"
                value={editingSlide.title}
                onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-center text-xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary sm:text-2xl"
              />
              <input
                type="text"
                value={editingSlide.subtitle || ""}
                onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-center text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Subtitulo"
              />

              <div className="space-y-3 pt-4">
                {editingSlide.content.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleContentChange(index, e.target.value)}
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      onClick={() => handleRemoveContent(index)}
                      className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                      disabled={editingSlide.content.length <= 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleAddContent}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Plus className="h-4 w-4" />
                  Agregar punto
                </button>
              </div>

              <div className="flex justify-center gap-2 pt-4">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
                >
                  <Check className="h-4 w-4" />
                  Guardar
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
                >
                  <X className="h-4 w-4" />
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="mb-2 text-balance text-center text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                {slide.title}
              </h2>
              {slide.subtitle && (
                <p className="mb-8 text-center text-base text-muted-foreground sm:text-lg">
                  {slide.subtitle}
                </p>
              )}
              <ul className="space-y-4">
                {slide.content.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 rounded-lg bg-card p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="text-sm text-foreground sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-border bg-card/50 px-4 py-4 sm:px-8">
        <button
          onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <div className="flex gap-2">
            {slidesData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 bg-primary"
                    : "bg-border hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>

        <button
          onClick={() => setCurrentSlide(Math.min(slidesData.length - 1, currentSlide + 1))}
          disabled={currentSlide === slidesData.length - 1}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
