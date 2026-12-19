"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import { Pencil, Save, X, Plus, GripVertical } from "lucide-react"
import { useRouter } from "next/navigation"
import { ImageUpload } from "./image-upload"

export function ContentSectionManager({ initialSections }: { initialSections: any[] }) {
  const router = useRouter()
  const [sections, setSections] = useState(initialSections)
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

    const draggedIndex = sections.findIndex((s) => s.id === draggedItem)
    const targetIndex = sections.findIndex((s) => s.id === targetId)

    const newSections = [...sections]
    const [removed] = newSections.splice(draggedIndex, 1)
    newSections.splice(targetIndex, 0, removed)

    setSections(newSections)
    setDraggedItem(null)

    const supabase = createClient()
    const updates = newSections.map((section, index) => ({
      id: section.id,
      display_order: index,
    }))

    for (const update of updates) {
      await supabase.from("content_sections").update({ display_order: update.display_order }).eq("id", update.id)
    }

    router.refresh()
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  const handleAddNew = () => {
    setIsAdding(true)
    setFormData({
      section_key: "",
      title: "",
      subtitle: "",
      description: "",
      image_url: "",
    })
  }

  const handleEdit = (section: any) => {
    setEditingId(section.id)
    setIsAdding(false)
    setFormData(section)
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
      section_key: formData.section_key,
      title: formData.title,
      subtitle: formData.subtitle,
      description: formData.description,
      image_url: formData.image_url,
    }

    const { data, error } = await supabase.from("content_sections").insert(dataToSave).select().single()

    if (!error && data) {
      setSections([...sections, data])
      setIsAdding(false)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()

    const { error } = await supabase.from("content_sections").update(formData).eq("id", editingId)

    if (!error) {
      setSections(sections.map((s) => (s.id === editingId ? formData : s)))
      setEditingId(null)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Content Sections</CardTitle>
              <CardDescription>Manage hero, about, and other content sections - drag to reorder</CardDescription>
            </div>
            <Button onClick={handleAddNew} disabled={isAdding}>
              <Plus className="mr-2 h-4 w-4" />
              Add New Section
            </Button>
          </div>
        </CardHeader>
      </Card>

      {isAdding && (
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">New Content Section</CardTitle>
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
              label="Section Image (optional)"
            />
            <div className="space-y-2">
              <Label htmlFor="new-section-key">Section Key</Label>
              <Input
                id="new-section-key"
                value={formData.section_key || ""}
                onChange={(e) => setFormData({ ...formData, section_key: e.target.value })}
                placeholder="e.g., hero, about, contact"
              />
              <p className="text-xs text-muted-foreground">Unique identifier for this section</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-title">Title</Label>
              <Input
                id="new-title"
                value={formData.title || ""}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Section title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-subtitle">Subtitle</Label>
              <Input
                id="new-subtitle"
                value={formData.subtitle || ""}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="Section subtitle (optional)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-description">Description</Label>
              <Textarea
                id="new-description"
                rows={4}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed description..."
              />
            </div>
          </CardContent>
        </Card>
      )}

      {sections.map((section) => (
        <Card
          key={section.id}
          draggable={editingId !== section.id}
          onDragStart={(e) => handleDragStart(e, section.id)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, section.id)}
          onDragEnd={handleDragEnd}
          className={`${draggedItem === section.id ? "opacity-50" : ""} ${editingId !== section.id ? "cursor-move" : ""}`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {editingId !== section.id && <GripVertical className="h-5 w-5 text-muted-foreground" />}
                <CardTitle className="text-lg capitalize">{section.section_key}</CardTitle>
              </div>
              {editingId === section.id || isAdding ? (
                <div className="flex gap-2">
                  <Button size="sm" onClick={editingId ? handleSave : handleCreate} disabled={saving}>
                    <Save className="mr-2 h-4 w-4" />
                    {editingId ? "Save" : "Create"}
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancel}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button size="sm" variant="outline" onClick={() => handleEdit(section)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {editingId === section.id || isAdding ? (
              <>
                <ImageUpload
                  currentImageUrl={formData.image_url}
                  onImageUploaded={(url) => setFormData({ ...formData, image_url: url })}
                  label="Section Image (optional)"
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
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={formData.subtitle || ""}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={formData.description || ""}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detailed description..."
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Title</p>
                  <p className="text-base">{section.title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Subtitle</p>
                  <p className="text-base">{section.subtitle}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-base">{section.description}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
