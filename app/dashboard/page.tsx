"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { UtensilsCrossed, LogOut, BookOpen, Search, Plus, Calendar, Clock, Users } from "lucide-react"
import { useAuth } from "@/lib/auth"

interface Booking {
  id: string
  restaurant: string
  date: string
  time: string
  guests: number
  status: "confirmed" | "pending" | "cancelled"
}

export default function Dashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([
    { id: "1", restaurant: "The Golden Fork", date: "2025-11-15", time: "19:00", guests: 4, status: "confirmed" },
    { id: "2", restaurant: "Pasta Paradise", date: "2025-11-20", time: "18:30", guests: 2, status: "pending" },
    { id: "3", restaurant: "Ocean View", date: "2025-11-25", time: "20:00", guests: 6, status: "confirmed" },
  ])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role === "admin") {
        router.push("/admin")
      }
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const filteredBookings = bookings.filter((booking) =>
    booking.restaurant.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const cancelBooking = (id: string) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)))
  }

  if (!user) return null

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
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{user.email}</span>
              <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">My Bookings</h1>
              <p className="text-muted-foreground mt-1">Manage your restaurant reservations</p>
            </div>
            <Link href="/dashboard/book">
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4" />
                New Booking
              </Button>
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search restaurants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Bookings Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <Card key={booking.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg">{booking.restaurant}</h3>
                    <div
                      className={`inline-block px-2 py-1 rounded text-xs font-medium mt-2 ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-800"
                          : booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{new Date(booking.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="w-4 h-4 text-primary" />
                      <span>{booking.guests} guests</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Link href={`/dashboard/book/${booking.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Edit
                      </Button>
                    </Link>
                    {booking.status !== "cancelled" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-destructive bg-transparent"
                        onClick={() => cancelBooking(booking.id)}
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 col-span-full flex flex-col items-center justify-center">
              <BookOpen className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
              <p className="text-muted-foreground text-center mb-6">
                {searchTerm ? "Try a different search term" : "Create your first reservation now"}
              </p>
              <Link href="/dashboard/book">
                <Button className="bg-primary hover:bg-primary/90">Make a Booking</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
