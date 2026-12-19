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
import { ImageUpload } from "./image-upload"

export function PortfolioManager({ initialItems }: { initialItems: any[] }) {
  const router = useRouter()
  const [items, setItems] = useState(initialItems)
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

    const draggedIndex = items.findIndex((i) => i.id === draggedItem)
    const targetIndex = items.findIndex((i) => i.id === targetId)

    const newItems = [...items]
    const [removed] = newItems.splice(draggedIndex, 1)
    newItems.splice(targetIndex, 0, removed)

    setItems(newItems)
    setDraggedItem(null)

    const supabase = createClient()
    const updates = newItems.map((item, index) => ({
      id: item.id,
      display_order: index,
    }))

    for (const update of updates) {
      await supabase.from("portfolio_items").update({ display_order: update.display_order }).eq("id", update.id)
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
      category: "",
      tags: "",
      image_url: "",
    })
  }

  const handleEdit = (item: any) => {
    setEditingId(item.id)
    setIsAdding(false)
    setFormData({ ...item, tags: item.tags?.join(", ") || "" })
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
      category: formData.category,
      tags: formData.tags
        .split(",")
        .map((t: string) => t.trim())
        .filter((t: string) => t),
      image_url: formData.image_url || "/placeholder.svg?height=400&width=600",
    }

    const { data, error } = await supabase.from("portfolio_items").insert(dataToSave).select().single()

    if (!error && data) {
      setItems([...items, data])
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
      tags: formData.tags
        .split(",")
        .map((t: string) => t.trim())
        .filter((t: string) => t),
    }

    const { error } = await supabase.from("portfolio_items").update(dataToSave).eq("id", editingId)

    if (!error) {
      setItems(items.map((i) => (i.id === editingId ? dataToSave : i)))
      setEditingId(null)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio item?")) return

    const supabase = createClient()
    const { error } = await supabase.from("portfolio_items").delete().eq("id", id)

    if (!error) {
      setItems(items.filter((i) => i.id !== id))
      router.refresh()
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Portfolio</CardTitle>
              <CardDescription>Showcase your best work and projects - drag to reorder</CardDescription>
            </div>
            <Button onClick={handleAddNew} disabled={isAdding}>
              <Plus className="mr-2 h-4 w-4" />
              Add New Project
            </Button>
          </div>
        </CardHeader>
      </Card>

      {isAdding && (
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">New Portfolio Item</CardTitle>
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
            <ImageUpload
              currentImageUrl={formData.image_url}
              onImageUploaded={(url) => setFormData({ ...formData, image_url: url })}
              label="Project Image"
            />
            <div className="space-y-2">
              <Label htmlFor="new-title">Title</Label>
              <Input
                id="new-title"
                value={formData.title || ""}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Project name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-description">Description</Label>
              <Textarea
                id="new-description"
                rows={3}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the project..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-category">Category</Label>
              <Input
                id="new-category"
                value={formData.category || ""}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g., Web Design, Branding, Mobile App"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-tags">Tags (comma separated)</Label>
              <Input
                id="new-tags"
                value={formData.tags || ""}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="UI/UX, Modern, Minimalist"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {items.map((item) => (
        <Card
          key={item.id}
          draggable={editingId !== item.id}
          onDragStart={(e) => handleDragStart(e, item.id)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, item.id)}
          onDragEnd={handleDragEnd}
          className={`${draggedItem === item.id ? "opacity-50" : ""} ${editingId !== item.id ? "cursor-move" : ""}`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {editingId !== item.id && <GripVertical className="h-5 w-5 text-muted-foreground" />}
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </div>
              {editingId === item.id ? (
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
                  <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {editingId === item.id ? (
              <>
                <ImageUpload
                  currentImageUrl={formData.image_url}
                  onImageUploaded={(url) => setFormData({ ...formData, image_url: url })}
                  label="Project Image"
                />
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
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={formData.category || ""}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input
                    id="tags"
                    value={formData.tags || ""}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-base">{item.description}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Category</p>
                  <p className="text-base">{item.category}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tags</p>
                  <p className="text-base">{item.tags?.join(", ")}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
