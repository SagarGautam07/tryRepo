"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { UtensilsCrossed, Clock, Users, Smartphone } from "lucide-react"
import { useAuth } from "@/lib/auth"

export default function Home() {
  const { user, isAuthenticated } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && isAuthenticated() && user) {
      if (user.role === "admin") {
        window.location.href = "/admin"
      } else {
        window.location.href = "/dashboard"
      }
    }
  }, [mounted, isAuthenticated, user])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-primary">DineHub</span>
            </div>
            <div className="flex gap-4">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl sm:text-6xl font-bold text-balance">Book Your Perfect Table</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Reserve a table at your favorite restaurants in seconds. Manage bookings, get real-time updates, and enjoy
            seamless dining experiences.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose DineHub?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Instant Booking",
                desc: "Reserve tables in seconds with real-time availability",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Party Management",
                desc: "Manage guest count and special requests easily",
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: "Mobile Ready",
                desc: "Book on the go with our responsive design",
              },
              {
                icon: <UtensilsCrossed className="w-8 h-8" />,
                title: "Admin Control",
                desc: "Monitor all bookings and manage your restaurant",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 space-y-3 hover:shadow-lg transition-shadow">
                <div className="text-accent">{feature.icon}</div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
