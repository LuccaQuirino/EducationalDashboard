"use client"

import { useState } from "react"
import { X, Smartphone, TestTube, Syringe, CircleDot, Lightbulb, AlertCircle, Package, CheckCircle, Pencil, Check, Plus, Trash2 } from "lucide-react"

export interface EquipmentItem {
  id: string
  name: string
  shortDescription: string
  function: string
  storage: string[]
  commonErrors: string[]
  suggestions: string[]
}

interface EquipmentGuideProps {
  isAdmin: boolean
  equipmentData: EquipmentItem[]
  setEquipmentData: (equipment: EquipmentItem[]) => void
}

const equipmentIcons: Record<string, React.ElementType> = {
  glucometer: Smartphone,
  strips: TestTube,
  lancing: Syringe,
  lancets: CircleDot,
}

export function EquipmentGuide({ isAdmin, equipmentData, setEquipmentData }: EquipmentGuideProps) {
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editingItem, setEditingItem] = useState<EquipmentItem | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const handleEdit = () => {
    if (selectedItem) {
      setEditingItem({ ...selectedItem })
      setIsEditing(true)
      setIsAddingNew(false)
    }
  }

  const handleAddNew = () => {
    const newItem: EquipmentItem = {
      id: `equipment-${Date.now()}`,
      name: "Nuevo Equipo",
      shortDescription: "Descripcion breve del equipo",
      function: "Funcion del equipo en el mostrador de la farmacia.",
      storage: ["Instruccion de almacenamiento 1"],
      commonErrors: ["Error comun 1"],
      suggestions: ["Sugerencia 1"],
    }
    setEditingItem(newItem)
    setSelectedItem(newItem)
    setIsEditing(true)
    setIsAddingNew(true)
  }

  const handleSave = () => {
    if (editingItem) {
      if (isAddingNew) {
        setEquipmentData([...equipmentData, editingItem])
      } else {
        const newEquipment = equipmentData.map((item) =>
          item.id === editingItem.id ? editingItem : item
        )
        setEquipmentData(newEquipment)
      }
      setSelectedItem(editingItem)
      setIsEditing(false)
      setEditingItem(null)
      setIsAddingNew(false)
    }
  }

  const handleCancel = () => {
    if (isAddingNew) {
      setSelectedItem(null)
    }
    setIsEditing(false)
    setEditingItem(null)
    setIsAddingNew(false)
  }

  const handleDelete = () => {
    if (selectedItem && equipmentData.length > 1) {
      const newEquipment = equipmentData.filter((item) => item.id !== selectedItem.id)
      setEquipmentData(newEquipment)
      setSelectedItem(null)
      setIsEditing(false)
      setEditingItem(null)
      setIsAddingNew(false)
    }
  }

  const handleArrayChange = (field: "storage" | "commonErrors" | "suggestions", index: number, value: string) => {
    if (editingItem) {
      const newArray = [...editingItem[field]]
      newArray[index] = value
      setEditingItem({ ...editingItem, [field]: newArray })
    }
  }

  const handleAddArrayItem = (field: "storage" | "commonErrors" | "suggestions") => {
    if (editingItem) {
      setEditingItem({
        ...editingItem,
        [field]: [...editingItem[field], "Nuevo elemento"],
      })
    }
  }

  const handleRemoveArrayItem = (field: "storage" | "commonErrors" | "suggestions", index: number) => {
    if (editingItem && editingItem[field].length > 1) {
      const newArray = editingItem[field].filter((_, i) => i !== index)
      setEditingItem({ ...editingItem, [field]: newArray })
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Guia de Equipamiento</h2>
            <p className="mt-2 text-muted-foreground">
              Selecciona un componente para ver informacion detallada
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {equipmentData.map((item) => {
              const Icon = equipmentIcons[item.id] || Smartphone
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedItem(item)
                    setIsEditing(false)
                    setEditingItem(null)
                    setIsAddingNew(false)
                  }}
                  className="group flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-primary hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-foreground">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.shortDescription}</p>
                  </div>
                </button>
              )
            })}
            {isAdmin && (
              <button
                onClick={handleAddNew}
                className="group flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-border bg-card/50 p-6 text-left transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent/20">
                  <Plus className="h-7 w-7 text-accent" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-muted-foreground group-hover:text-foreground">Agregar Equipo</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Crear nueva tarjeta</p>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-card shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  {(() => {
                    const Icon = equipmentIcons[selectedItem.id] || Smartphone
                    return <Icon className="h-5 w-5 text-primary" />
                  })()}
                </div>
                {isEditing && editingItem ? (
                  <input
                    type="text"
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    className="rounded-lg border border-border bg-background px-3 py-1 text-xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ) : (
                  <h3 className="text-xl font-bold text-foreground">{selectedItem.name}</h3>
                )}
              </div>
              <div className="flex items-center gap-2">
                {isAdmin && !isEditing && (
                  <button
                    onClick={handleEdit}
                    className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/80"
                  >
                    <Pencil className="h-4 w-4" />
                    Editar
                  </button>
                )}
                <button
                  onClick={() => {
                    setSelectedItem(null)
                    setIsEditing(false)
                    setEditingItem(null)
                  }}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-6 p-6">
              {isEditing && editingItem ? (
                <>
                  {/* Edit Mode */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Descripcion corta</label>
                    <input
                      type="text"
                      value={editingItem.shortDescription}
                      onChange={(e) => setEditingItem({ ...editingItem, shortDescription: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Funcion en el Mostrador</label>
                    <textarea
                      value={editingItem.function}
                      onChange={(e) => setEditingItem({ ...editingItem, function: e.target.value })}
                      rows={3}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  {/* Storage */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Almacenamiento</label>
                    <div className="space-y-2">
                      {editingItem.storage.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleArrayChange("storage", index, e.target.value)}
                            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <button
                            onClick={() => handleRemoveArrayItem("storage", index)}
                            className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => handleAddArrayItem("storage")}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Plus className="h-4 w-4" />
                        Agregar
                      </button>
                    </div>
                  </div>

                  {/* Common Errors */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Errores Comunes</label>
                    <div className="space-y-2">
                      {editingItem.commonErrors.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleArrayChange("commonErrors", index, e.target.value)}
                            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <button
                            onClick={() => handleRemoveArrayItem("commonErrors", index)}
                            className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => handleAddArrayItem("commonErrors")}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Plus className="h-4 w-4" />
                        Agregar
                      </button>
                    </div>
                  </div>

                  {/* Suggestions */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Sugerencias</label>
                    <div className="space-y-2">
                      {editingItem.suggestions.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleArrayChange("suggestions", index, e.target.value)}
                            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <button
                            onClick={() => handleRemoveArrayItem("suggestions", index)}
                            className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => handleAddArrayItem("suggestions")}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Plus className="h-4 w-4" />
                        Agregar
                      </button>
                    </div>
                  </div>

                  {/* Save/Cancel buttons */}
                  <div className="flex justify-end gap-2 pt-4">
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
                    >
                      <X className="h-4 w-4" />
                      Cancelar
                    </button>
                    {!isAddingNew && equipmentData.length > 1 && (
                      <button
                        onClick={handleDelete}
                        className="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-destructive/80"
                      >
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                      </button>
                    )}
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
                    >
                      <Check className="h-4 w-4" />
                      Guardar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* View Mode */}
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-accent" />
                      <h4 className="font-semibold text-foreground">Funcion en el Mostrador</h4>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{selectedItem.function}</p>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold text-foreground">Almacenamiento</h4>
                    </div>
                    <ul className="space-y-2">
                      {selectedItem.storage.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      <h4 className="font-semibold text-foreground">Errores Comunes del Paciente</h4>
                    </div>
                    <ul className="space-y-2">
                      {selectedItem.commonErrors.map((error, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                          <span>{error}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <h4 className="font-semibold text-foreground">Que Debe Sugerir el Auxiliar</h4>
                    </div>
                    <ul className="space-y-2">
                      {selectedItem.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
