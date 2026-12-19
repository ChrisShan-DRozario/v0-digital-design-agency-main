import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star, Lightbulb, Award, Target, CheckCircle2, Menu } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const supabase = await createClient()

  const [heroSection, aboutSection, ctaSection, services, portfolioItems, testimonials] = await Promise.all([
    supabase.from("content_sections").select("*").eq("section_key", "hero").eq("is_active", true).single(),
    supabase.from("content_sections").select("*").eq("section_key", "about").eq("is_active", true).single(),
    supabase.from("content_sections").select("*").eq("section_key", "cta").eq("is_active", true).single(),
    supabase.from("services").select("*").eq("is_active", true).order("display_order"),
    supabase.from("portfolio_items").select("*").eq("is_active", true).order("display_order").limit(3),
    supabase.from("testimonials").select("*").eq("is_active", true).order("display_order").limit(3),
  ])

  const hero = heroSection.data
  const about = aboutSection.data
  const cta = ctaSection.data
  const servicesList = services.data || []
  const portfolio = portfolioItems.data || []
  const testimonialsList = testimonials.data || []

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold">AGENCY</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm hover:text-yellow-400 transition">
              Services
            </Link>
            <Link href="#projects" className="text-sm hover:text-yellow-400 transition">
              Projects
            </Link>
            <Link href="#about" className="text-sm hover:text-yellow-400 transition">
              About
            </Link>
            <Link href="#contact" className="text-sm hover:text-yellow-400 transition">
              Contact
            </Link>
          </nav>
          <Button className="bg-yellow-400 text-black hover:bg-yellow-500">Get Started</Button>
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {hero && (
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-6">
                ⚡ Digital Solutions Expert
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                {hero.title?.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-yellow-400">{hero.title?.split(" ").pop()}</span>
              </h1>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">{hero.description}</p>
              <div className="flex gap-4">
                <Button className="bg-yellow-400 text-black hover:bg-yellow-500 px-8 py-6 text-lg">
                  Start Your Project
                </Button>
                <Button
                  variant="outline"
                  className="border-zinc-700 hover:bg-zinc-900 px-8 py-6 text-lg bg-transparent"
                >
                  View Portfolio
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-yellow-400">
                <img src="/images/image.jpeg" alt="Team collaboration" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats Bar */}
      <section className="border-y border-zinc-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">300+</div>
              <div className="text-sm text-zinc-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">98%</div>
              <div className="text-sm text-zinc-400">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">50+</div>
              <div className="text-sm text-zinc-400">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">8+</div>
              <div className="text-sm text-zinc-400">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20" id="services">
        <div className="text-center mb-16">
          <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-4">What We Do</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            End-to-End <span className="text-yellow-400">Digital Solutions</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Comprehensive services designed to elevate your brand and drive measurable results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {servicesList.map((service) => (
            <Card key={service.id} className="bg-zinc-900 border-zinc-800 p-8 hover:border-yellow-400 transition">
              <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-400 mb-6">{service.description}</p>
              {service.features && service.features.length > 0 && (
                <ul className="space-y-2">
                  {service.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </div>
      </section>

      {portfolio.length > 0 && (
        <section className="container mx-auto px-4 py-20 bg-black" id="projects">
          <div className="text-center mb-16">
            <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-4">Our Work</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-yellow-400">Projects</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Explore our portfolio of successful digital transformations and impactful solutions
            </p>
          </div>

          <div className="space-y-12">
            {portfolio.map((project, idx) => (
              <div key={project.id} className="grid md:grid-cols-2 gap-8 items-center">
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <div
                    className={`${
                      idx % 2 === 0 ? "bg-yellow-400" : "bg-zinc-900"
                    } rounded-2xl p-12 aspect-square flex items-center justify-center`}
                  >
                    <div className="w-64 h-96 bg-black rounded-2xl shadow-2xl">
                      <div className="p-4 space-y-4">
                        <div className="w-full h-32 bg-yellow-400 rounded-lg"></div>
                        <div className="space-y-2">
                          <div className="w-3/4 h-3 bg-zinc-800 rounded"></div>
                          <div className="w-1/2 h-3 bg-zinc-800 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                  <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                  <p className="text-zinc-400 mb-6 leading-relaxed">{project.description}</p>
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag: string, tagIdx: number) => (
                        <span key={tagIdx} className="px-3 py-1 bg-zinc-900 text-yellow-400 text-sm rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <Button variant="link" className="text-yellow-400 hover:text-yellow-300 p-0">
                    View Case Study →
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* How We Work */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-4">
            Our Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How We <span className="text-yellow-400">Work</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            A proven methodology that delivers exceptional results through collaboration and innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-zinc-900 border-zinc-800 p-8 relative">
            <div className="absolute -top-4 left-8 w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-black">
              1
            </div>
            <h3 className="text-xl font-bold mb-3 mt-4">Discovery</h3>
            <p className="text-zinc-400 text-sm mb-4">
              We dive deep into understanding your business, goals, and target audience.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Requirements Gathering</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Market Analysis</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Competitor Research</span>
              </li>
            </ul>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-8 relative">
            <div className="absolute -top-4 left-8 w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-black">
              2
            </div>
            <h3 className="text-xl font-bold mb-3 mt-4">Strategy</h3>
            <p className="text-zinc-400 text-sm mb-4">
              We develop a comprehensive strategy aligned with your business objectives.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Strategic Planning</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Technology Selection</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Resource Allocation</span>
              </li>
            </ul>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-8 relative">
            <div className="absolute -top-4 left-8 w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-black">
              3
            </div>
            <h3 className="text-xl font-bold mb-3 mt-4">Design & Development</h3>
            <p className="text-zinc-400 text-sm mb-4">
              Our team brings your vision to life with cutting-edge design and development.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Wireframing & Prototyping</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Visual Design</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Frontend & Backend</span>
              </li>
            </ul>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-8 relative">
            <div className="absolute -top-4 left-8 w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-black">
              4
            </div>
            <h3 className="text-xl font-bold mb-3 mt-4">Launch & Optimize</h3>
            <p className="text-zinc-400 text-sm mb-4">
              We launch your project and continuously optimize for peak performance.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Quality Assurance</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Deployment</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-400">Performance Monitoring</span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">
              <span className="text-yellow-400">500</span>+
            </div>
            <p className="text-zinc-400">Happy Clients</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">
              <span className="text-yellow-400">98</span>%
            </div>
            <p className="text-zinc-400">Success Rate</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">
              <span className="text-yellow-400">50</span>+
            </div>
            <p className="text-zinc-400">Team Experts</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">
              <span className="text-yellow-400">8</span>+
            </div>
            <p className="text-zinc-400">Years in Business</p>
          </div>
        </div>
      </section>

      {/* About Section - Dynamic Content */}
      {about && (
        <section className="container mx-auto px-4 py-20" id="about">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-6">
                About Us
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Building Trust Through <span className="text-yellow-400">Excellence</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">{about.description}</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Award-Winning Design</h4>
                    <p className="text-sm text-zinc-400">Recognized globally for creative excellence</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Client-Centric Approach</h4>
                    <p className="text-sm text-zinc-400">Your success is our priority</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Proven Track Record</h4>
                    <p className="text-sm text-zinc-400">500+ successful projects delivered</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img src="/modern-office-interior.png" alt="Office space" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img src="/team-collaboration.png" alt="Team meeting" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img src="/designer-workspace.png" alt="Workspace" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-yellow-400 flex items-center justify-center p-8">
                  <div className="text-center text-black">
                    <div className="text-4xl font-bold mb-2">8+</div>
                    <div className="text-sm font-medium">Years of Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Team Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-4">
            Meet Our Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The <span className="text-yellow-400">Experts</span> Behind Your Success
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
            <div className="aspect-square overflow-hidden">
              <img src="/male-designer-headshot.png" alt="Team member" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-1">John Davis</h3>
              <p className="text-sm text-yellow-400 mb-2">Creative Director</p>
              <p className="text-xs text-zinc-400">15 years of design excellence</p>
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
            <div className="aspect-square overflow-hidden">
              <img
                src="/professional-headshot-female-developer.jpg"
                alt="Team member"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-1">Sarah Chen</h3>
              <p className="text-sm text-yellow-400 mb-2">Lead Developer</p>
              <p className="text-xs text-zinc-400">Full-stack expert</p>
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
            <div className="aspect-square overflow-hidden">
              <img
                src="/professional-headshot-male-strategist.jpg"
                alt="Team member"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-1">Michael Ross</h3>
              <p className="text-sm text-yellow-400 mb-2">Strategy Lead</p>
              <p className="text-xs text-zinc-400">Digital transformation specialist</p>
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
            <div className="aspect-square overflow-hidden">
              <img
                src="/professional-headshot-female-ux-designer.jpg"
                alt="Team member"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-1">Emma Wilson</h3>
              <p className="text-sm text-yellow-400 mb-2">UX Director</p>
              <p className="text-xs text-zinc-400">User experience innovator</p>
            </div>
          </Card>
        </div>
      </section>

      {testimonialsList.length > 0 && (
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-4">
              Testimonials
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="text-yellow-400">Clients Say</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonialsList.map((testimonial) => (
              <Card key={testimonial.id} className="bg-zinc-900 border-zinc-800 p-8">
                <div className="flex mb-4">
                  {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="font-bold text-black text-lg">
                      {testimonial.client_name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.client_name}</p>
                    <p className="text-sm text-zinc-400">
                      {testimonial.client_role} at {testimonial.client_company}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-zinc-900 text-yellow-400 px-4 py-2 rounded-full text-sm mb-4">
            Credentials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & <span className="text-yellow-400">Partnerships</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center justify-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <div className="w-16 h-16 bg-yellow-400 rounded-lg flex items-center justify-center">
                <Award className="w-8 h-8 text-black" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {cta && (
        <section className="container mx-auto px-4 py-20" id="contact">
          <div className="bg-yellow-400 rounded-3xl p-12 md:p-20 text-center text-black">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{cta.title}</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">{cta.description}</p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-black text-yellow-400 hover:bg-zinc-900 px-8 py-6 text-lg">Get Started</Button>
              <Button
                variant="outline"
                className="border-black text-black hover:bg-black/10 px-8 py-6 text-lg bg-transparent"
              >
                Schedule a Call
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-800">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-black" />
                </div>
                <span className="text-xl font-bold">AGENCY</span>
              </div>
              <p className="text-sm text-zinc-400">
                Crafting exceptional digital experiences that transform businesses and engage audiences.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Brand Strategy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    UX/UI Design
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Digital Marketing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Twitter
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    LinkedIn
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-400 transition">
                    Dribbble
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-zinc-400">© 2025 AGENCY. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-zinc-400">
              <Link href="#" className="hover:text-yellow-400 transition">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-yellow-400 transition">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
