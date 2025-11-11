"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { UtensilsCrossed, LogOut, BarChart3, Users, Calendar, TrendingUp } from "lucide-react"
import { useAuth } from "@/lib/auth"

interface AdminBooking {
  id: string
  customerName: string
  restaurant: string
  date: string
  time: string
  guests: number
  status: "confirmed" | "pending" | "cancelled"
}

export default function AdminDashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const [bookings, setBookings] = useState<AdminBooking[]>([
    {
      id: "1",
      customerName: "John Doe",
      restaurant: "The Golden Fork",
      date: "2025-11-15",
      time: "19:00",
      guests: 4,
      status: "confirmed",
    },
    {
      id: "2",
      customerName: "Jane Smith",
      restaurant: "Pasta Paradise",
      date: "2025-11-20",
      time: "18:30",
      guests: 2,
      status: "pending",
    },
    {
      id: "3",
      customerName: "Mike Johnson",
      restaurant: "Ocean View",
      date: "2025-11-25",
      time: "20:00",
      guests: 6,
      status: "confirmed",
    },
    {
      id: "4",
      customerName: "Sarah Wilson",
      restaurant: "The Golden Fork",
      date: "2025-11-16",
      time: "19:30",
      guests: 3,
      status: "cancelled",
    },
  ])
  const [filterStatus, setFilterStatus] = useState<"all" | "confirmed" | "pending" | "cancelled">("all")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== "admin") {
        router.push("/dashboard")
      }
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const updateBookingStatus = (id: string, status: AdminBooking["status"]) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)))
  }

  const filteredBookings = bookings.filter((booking) => {
    const matchesStatus = filterStatus === "all" || booking.status === filterStatus
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.restaurant.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    pending: bookings.filter((b) => b.status === "pending").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  }

  if (!user || user.role !== "admin") return null

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-primary">DineHub Admin</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Booking Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage all restaurant reservations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Bookings", value: stats.total, icon: Calendar },
            { label: "Confirmed", value: stats.confirmed, icon: TrendingUp, color: "text-green-600" },
            { label: "Pending", value: stats.pending, icon: Users, color: "text-yellow-600" },
            { label: "Cancelled", value: stats.cancelled, icon: BarChart3, color: "text-red-600" },
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <Card key={idx} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color || "text-primary"}`} />
                </div>
              </Card>
            )
          })}
        </div>

        {/* Search and Filter */}
        <Card className="p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Input
              placeholder="Search by customer name or restaurant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-3 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="all">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </Card>

        {/* Bookings Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-secondary/50">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Customer</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Restaurant</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Date & Time</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Guests</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-b hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-4 text-sm">{booking.customerName}</td>
                    <td className="px-6 py-4 text-sm">{booking.restaurant}</td>
                    <td className="px-6 py-4 text-sm">
                      {new Date(booking.date).toLocaleDateString()} at {booking.time}
                    </td>
                    <td className="px-6 py-4 text-sm">{booking.guests}</td>
                    <td className="px-6 py-4">
                      <div
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-800"
                            : booking.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {booking.status === "pending" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateBookingStatus(booking.id, "confirmed")}
                            className="text-xs"
                          >
                            Confirm
                          </Button>
                        )}
                        {booking.status !== "cancelled" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateBookingStatus(booking.id, "cancelled")}
                            className="text-xs text-destructive"
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredBookings.length === 0 && (
              <div className="px-6 py-12 text-center text-muted-foreground">
                No bookings found matching your search criteria
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
