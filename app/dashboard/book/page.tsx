"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { UtensilsCrossed, ArrowLeft } from "lucide-react"

const restaurants = [
  { id: "1", name: "The Golden Fork", cuisine: "Italian" },
  { id: "2", name: "Pasta Paradise", cuisine: "Italian" },
  { id: "3", name: "Ocean View", cuisine: "Seafood" },
  { id: "4", name: "Dragon Palace", cuisine: "Chinese" },
  { id: "5", name: "Spice Route", cuisine: "Indian" },
  { id: "6", name: "Le Petit Bistro", cuisine: "French" },
]

export default function BookTable() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    restaurant: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
    name: "",
    phone: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.restaurant) newErrors.restaurant = "Restaurant is required"
    if (!formData.date) newErrors.date = "Date is required"
    if (!formData.time) newErrors.time = "Time is required"
    if (!formData.name) newErrors.name = "Name is required"
    if (!formData.phone) newErrors.phone = "Phone is required"
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length === 0) {
      // Show success and redirect
      alert("Booking confirmed!")
      router.push("/dashboard")
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <UtensilsCrossed className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-primary">DineHub</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/dashboard" className="flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Bookings
        </Link>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">Reserve a Table</h1>
          <p className="text-muted-foreground mb-8">Fill in the details to book your perfect dining experience</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Restaurant Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Restaurant *</label>
              <select
                name="restaurant"
                value={formData.restaurant}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
              >
                <option value="">Choose a restaurant...</option>
                {restaurants.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} - {r.cuisine}
                  </option>
                ))}
              </select>
              {errors.restaurant && <p className="text-xs text-destructive">{errors.restaurant}</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Date *</label>
                <Input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                />
                {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Time *</label>
                <Input type="time" name="time" value={formData.time} onChange={handleChange} />
                {errors.time && <p className="text-xs text-destructive">{errors.time}</p>}
              </div>
            </div>

            {/* Guest Count */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Number of Guests</label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Name *</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone *</label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Special Requests</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any special dietary requirements or occasions?"
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                rows={4}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Link href="/dashboard" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                Confirm Booking
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
