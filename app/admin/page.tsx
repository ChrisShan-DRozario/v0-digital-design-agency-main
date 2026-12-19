import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/admin/login")
  }

  // Fetch all content
  const [contentSections, services, portfolioItems, testimonials] = await Promise.all([
    supabase.from("content_sections").select("*").order("display_order"),
    supabase.from("services").select("*").order("display_order"),
    supabase.from("portfolio_items").select("*").order("display_order"),
    supabase.from("testimonials").select("*").order("display_order"),
  ])

  return (
    <AdminDashboard
      user={user}
      initialData={{
        contentSections: contentSections.data || [],
        services: services.data || [],
        portfolioItems: portfolioItems.data || [],
        testimonials: testimonials.data || [],
      }}
    />
  )
}
