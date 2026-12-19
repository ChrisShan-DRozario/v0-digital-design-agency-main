"use client"

import { useState } from "react"
import type { User } from "@supabase/supabase-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, FileText, Briefcase, ImageIcon, MessageSquare, LogOut } from "lucide-react"
import { ContentSectionManager } from "./content-section-manager"
import { ServicesManager } from "./services-manager"
import { PortfolioManager } from "./portfolio-manager"
import { TestimonialsManager } from "./testimonials-manager"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type AdminData = {
  contentSections: any[]
  services: any[]
  portfolioItems: any[]
  testimonials: any[]
}

export function AdminDashboard({ user, initialData }: { user: User; initialData: AdminData }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6" />
            <h1 className="text-lg font-semibold">CMS Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container flex-1 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="content" className="gap-2">
              <FileText className="h-4 w-4" />
              Content
            </TabsTrigger>
            <TabsTrigger value="services" className="gap-2">
              <Briefcase className="h-4 w-4" />
              Services
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Testimonials
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Content Sections</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{initialData.contentSections.length}</div>
                  <p className="text-xs text-muted-foreground">Active sections</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Services</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{initialData.services.length}</div>
                  <p className="text-xs text-muted-foreground">Service offerings</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Portfolio Items</CardTitle>
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{initialData.portfolioItems.length}</div>
                  <p className="text-xs text-muted-foreground">Projects showcased</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Testimonials</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{initialData.testimonials.length}</div>
                  <p className="text-xs text-muted-foreground">Client reviews</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Welcome to Your CMS</CardTitle>
                <CardDescription>Manage all your website content from this dashboard</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Use the tabs above to manage different sections of your website. All changes are saved instantly and
                  will be reflected on your live website.
                </p>
                <div className="grid gap-2">
                  <Button variant="outline" onClick={() => setActiveTab("content")} className="justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    Edit Content Sections
                  </Button>
                  <Button variant="outline" onClick={() => setActiveTab("services")} className="justify-start">
                    <Briefcase className="mr-2 h-4 w-4" />
                    Manage Services
                  </Button>
                  <Button variant="outline" onClick={() => setActiveTab("portfolio")} className="justify-start">
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Update Portfolio
                  </Button>
                  <Button variant="outline" onClick={() => setActiveTab("testimonials")} className="justify-start">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Manage Testimonials
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content">
            <ContentSectionManager initialSections={initialData.contentSections} />
          </TabsContent>

          <TabsContent value="services">
            <ServicesManager initialServices={initialData.services} />
          </TabsContent>

          <TabsContent value="portfolio">
            <PortfolioManager initialItems={initialData.portfolioItems} />
          </TabsContent>

          <TabsContent value="testimonials">
            <TestimonialsManager initialTestimonials={initialData.testimonials} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
