"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import { Pencil, Save, X, Trash2, Plus, GripVertical } from "lucide-react"
import { useRouter } from "next/navigation"

export function ServicesManager({ initialServices }: { initialServices: any[] }) {
  const router = useRouter()
  const [services, setServices] = useState(initialServices)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState<any>({})
  const [saving, setSaving] = useState(false)
  const [draggedItem, setDraggedItem] = useState<string | null>(null)

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItem(id)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = async (e: React.DragEvent, targetId: string) => {
    e.preventDefault()
    if (!draggedItem || draggedItem === targetId) return

    const draggedIndex = services.findIndex((s) => s.id === draggedItem)
    const targetIndex = services.findIndex((s) => s.id === targetId)

    const newServices = [...services]
    const [removed] = newServices.splice(draggedIndex, 1)
    newServices.splice(targetIndex, 0, removed)

    setServices(newServices)
    setDraggedItem(null)

    const supabase = createClient()
    const updates = newServices.map((service, index) => ({
      id: service.id,
      display_order: index,
    }))

    for (const update of updates) {
      await supabase.from("services").update({ display_order: update.display_order }).eq("id", update.id)
    }

    router.refresh()
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  const handleAddNew = () => {
    setIsAdding(true)
    setFormData({
      title: "",
      description: "",
      icon: "Sparkles",
      features: "",
    })
  }

  const handleEdit = (service: any) => {
    setEditingId(service.id)
    setIsAdding(false)
    setFormData({ ...service, features: service.features?.join("\n") || "" })
  }

  const handleCancel = () => {
    setEditingId(null)
    setIsAdding(false)
    setFormData({})
  }

  const handleCreate = async () => {
    setSaving(true)
    const supabase = createClient()

    const dataToSave = {
      title: formData.title,
      description: formData.description,
      icon: formData.icon,
      features: formData.features.split("\n").filter((f: string) => f.trim()),
    }

    const { data, error } = await supabase.from("services").insert(dataToSave).select().single()

    if (!error && data) {
      setServices([...services, data])
      setIsAdding(false)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()

    const dataToSave = {
      ...formData,
      features: formData.features.split("\n").filter((f: string) => f.trim()),
    }

    const { error } = await supabase.from("services").update(dataToSave).eq("id", editingId)

    if (!error) {
      setServices(services.map((s) => (s.id === editingId ? dataToSave : s)))
      setEditingId(null)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return

    const supabase = createClient()
    const { error } = await supabase.from("services").delete().eq("id", id)

    if (!error) {
      setServices(services.filter((s) => s.id !== id))
      router.refresh()
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Services</CardTitle>
              <CardDescription>Manage your service offerings - drag to reorder</CardDescription>
            </div>
            <Button onClick={handleAddNew} disabled={isAdding}>
              <Plus className="mr-2 h-4 w-4" />
              Add New Service
            </Button>
          </div>
        </CardHeader>
      </Card>

      {isAdding && (
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">New Service</CardTitle>
              <div className="flex gap-2">
                <Button size="sm" onClick={handleCreate} disabled={saving}>
                  <Save className="mr-2 h-4 w-4" />
                  Create
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancel}>
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="new-title">Title</Label>
              <Input
                id="new-title"
                value={formData.title || ""}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Web Design"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-description">Description</Label>
              <Textarea
                id="new-description"
                rows={3}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your service..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-icon">Icon</Label>
              <Input
                id="new-icon"
                value={formData.icon || ""}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                placeholder="e.g., Sparkles, Palette, Code"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-features">Features (one per line)</Label>
              <Textarea
                id="new-features"
                rows={4}
                value={formData.features || ""}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {services.map((service) => (
        <Card
          key={service.id}
          draggable={editingId !== service.id}
          onDragStart={(e) => handleDragStart(e, service.id)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, service.id)}
          onDragEnd={handleDragEnd}
          className={`${draggedItem === service.id ? "opacity-50" : ""} ${editingId !== service.id ? "cursor-move" : ""}`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {editingId !== service.id && <GripVertical className="h-5 w-5 text-muted-foreground" />}
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </div>
              {editingId === service.id ? (
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave} disabled={saving}>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancel}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(service)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(service.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {editingId === service.id ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title || ""}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows={3}
                    value={formData.description || ""}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="icon">Icon</Label>
                  <Input
                    id="icon"
                    value={formData.icon || ""}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="features">Features (one per line)</Label>
                  <Textarea
                    id="features"
                    rows={4}
                    value={formData.features || ""}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-base">{service.description}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Features</p>
                  <ul className="list-inside list-disc text-base">
                    {service.features?.map((feature: string, idx: number) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
