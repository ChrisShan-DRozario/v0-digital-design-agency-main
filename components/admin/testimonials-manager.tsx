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

export function TestimonialsManager({ initialTestimonials }: { initialTestimonials: any[] }) {
  const router = useRouter()
  const [testimonials, setTestimonials] = useState(initialTestimonials)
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

    const draggedIndex = testimonials.findIndex((t) => t.id === draggedItem)
    const targetIndex = testimonials.findIndex((t) => t.id === targetId)

    const newTestimonials = [...testimonials]
    const [removed] = newTestimonials.splice(draggedIndex, 1)
    newTestimonials.splice(targetIndex, 0, removed)

    setTestimonials(newTestimonials)
    setDraggedItem(null)

    const supabase = createClient()
    const updates = newTestimonials.map((testimonial, index) => ({
      id: testimonial.id,
      display_order: index,
    }))

    for (const update of updates) {
      await supabase.from("testimonials").update({ display_order: update.display_order }).eq("id", update.id)
    }

    router.refresh()
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  const handleAddNew = () => {
    setIsAdding(true)
    setFormData({
      client_name: "",
      client_role: "",
      client_company: "",
      content: "",
      rating: 5,
      avatar_url: "",
    })
  }

  const handleEdit = (testimonial: any) => {
    setEditingId(testimonial.id)
    setIsAdding(false)
    setFormData(testimonial)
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
      client_name: formData.client_name,
      client_role: formData.client_role,
      client_company: formData.client_company,
      content: formData.content,
      rating: formData.rating || 5,
      avatar_url: formData.avatar_url,
    }

    const { data, error } = await supabase.from("testimonials").insert(dataToSave).select().single()

    if (!error && data) {
      setTestimonials([...testimonials, data])
      setIsAdding(false)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()

    const { error } = await supabase.from("testimonials").update(formData).eq("id", editingId)

    if (!error) {
      setTestimonials(testimonials.map((t) => (t.id === editingId ? formData : t)))
      setEditingId(null)
      setFormData({})
      router.refresh()
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return

    const supabase = createClient()
    const { error } = await supabase.from("testimonials").delete().eq("id", id)

    if (!error) {
      setTestimonials(testimonials.filter((t) => t.id !== id))
      router.refresh()
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Testimonials</CardTitle>
              <CardDescription>Manage client reviews and feedback - drag to reorder</CardDescription>
            </div>
            <Button onClick={handleAddNew} disabled={isAdding}>
              <Plus className="mr-2 h-4 w-4" />
              Add New Testimonial
            </Button>
          </div>
        </CardHeader>
      </Card>

      {isAdding && (
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">New Testimonial</CardTitle>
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
              currentImageUrl={formData.avatar_url}
              onImageUploaded={(url) => setFormData({ ...formData, avatar_url: url })}
              label="Client Avatar"
            />
            <div className="space-y-2">
              <Label htmlFor="new-client-name">Client Name</Label>
              <Input
                id="new-client-name"
                value={formData.client_name || ""}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-client-role">Role</Label>
              <Input
                id="new-client-role"
                value={formData.client_role || ""}
                onChange={(e) => setFormData({ ...formData, client_role: e.target.value })}
                placeholder="CEO, Marketing Director, etc."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-client-company">Company</Label>
              <Input
                id="new-client-company"
                value={formData.client_company || ""}
                onChange={(e) => setFormData({ ...formData, client_company: e.target.value })}
                placeholder="Company name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-content">Testimonial</Label>
              <Textarea
                id="new-content"
                rows={4}
                value={formData.content || ""}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="What did the client say about your work?"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-rating">Rating (1-5)</Label>
              <Input
                id="new-rating"
                type="number"
                min="1"
                max="5"
                value={formData.rating || 5}
                onChange={(e) => setFormData({ ...formData, rating: Number.parseInt(e.target.value) })}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {testimonials.map((testimonial) => (
        <Card
          key={testimonial.id}
          draggable={editingId !== testimonial.id}
          onDragStart={(e) => handleDragStart(e, testimonial.id)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, testimonial.id)}
          onDragEnd={handleDragEnd}
          className={`${draggedItem === testimonial.id ? "opacity-50" : ""} ${editingId !== testimonial.id ? "cursor-move" : ""}`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {editingId !== testimonial.id && <GripVertical className="h-5 w-5 text-muted-foreground" />}
                <CardTitle className="text-lg">{testimonial.client_name}</CardTitle>
              </div>
              {editingId === testimonial.id ? (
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
                  <Button size="sm" variant="outline" onClick={() => handleEdit(testimonial)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(testimonial.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {editingId === testimonial.id ? (
              <>
                <ImageUpload
                  currentImageUrl={formData.avatar_url}
                  onImageUploaded={(url) => setFormData({ ...formData, avatar_url: url })}
                  label="Client Avatar"
                />
                <div className="space-y-2">
                  <Label htmlFor="client_name">Client Name</Label>
                  <Input
                    id="client_name"
                    value={formData.client_name || ""}
                    onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="client_role">Role</Label>
                  <Input
                    id="client_role"
                    value={formData.client_role || ""}
                    onChange={(e) => setFormData({ ...formData, client_role: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="client_company">Company</Label>
                  <Input
                    id="client_company"
                    value={formData.client_company || ""}
                    onChange={(e) => setFormData({ ...formData, client_company: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Testimonial</Label>
                  <Textarea
                    id="content"
                    rows={4}
                    value={formData.content || ""}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rating">Rating (1-5)</Label>
                  <Input
                    id="rating"
                    type="number"
                    min="1"
                    max="5"
                    value={formData.rating || 5}
                    onChange={(e) => setFormData({ ...formData, rating: Number.parseInt(e.target.value) })}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Role & Company</p>
                  <p className="text-base">
                    {testimonial.client_role} at {testimonial.client_company}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Testimonial</p>
                  <p className="text-base">{testimonial.content}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Rating</p>
                  <p className="text-base">{"⭐".repeat(testimonial.rating || 5)}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
