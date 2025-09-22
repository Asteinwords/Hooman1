"use client"

import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, User, LogOut, Heart, Calendar, Activity } from "lucide-react"

interface Pet {
  id: string
  name: string
  species: string
  breed: string
  age: number | null
  gender: string | null
  personality: string | null
  size: string | null
  activity: string | null
  health: string | null
  createdAt: string
}

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [pets, setPets] = useState<Pet[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
      return
    }

    if (status === "authenticated") {
      fetchPets()
    }
  }, [status, router])

  const fetchPets = async () => {
    try {
      const response = await fetch("/api/pets")
      if (response.ok) {
        const data = await response.json()
        setPets(data.pets)
      } else {
        setError("Failed to load pets")
      }
    } catch (error) {
      setError("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  const getSpeciesEmoji = (species: string) => {
    const emojiMap: { [key: string]: string } = {
      dog: "🐕",
      cat: "🐱",
      bird: "🐦",
      rabbit: "🐰",
      hamster: "🐹",
      fish: "🐠",
      reptile: "🦎",
      other: "🐾",
    }
    return emojiMap[species.toLowerCase()] || "🐾"
  }

  const formatPersonality = (personality: string | null) => {
    if (!personality) return "Unknown"
    return personality
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const formatActivity = (activity: string | null) => {
    if (!activity) return "Unknown"
    return activity
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-accent/20 to-secondary/30">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 to-secondary/30">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary">Hooman Pets</h1>
              <Badge variant="secondary">Dashboard</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{session?.user?.name || session?.user?.email}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {session?.user?.name?.split(" ")[0] || "Pet Parent"}!
          </h2>
          <p className="text-muted-foreground">
            {pets.length === 0
              ? "Ready to tell us about your furry friend?"
              : `You have ${pets.length} pet${pets.length === 1 ? "" : "s"} in your care.`}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <Card
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => router.push("/questionnaire")}
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Add New Pet</h3>
                  <p className="text-sm text-muted-foreground">Tell us about another pet</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-accent/20 p-3 rounded-full">
                  <Heart className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">Total Pets</h3>
                  <p className="text-2xl font-bold text-primary">{pets.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-secondary/50 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">Member Since</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pets Grid */}
        {pets.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="space-y-4">
                <div className="text-6xl">🐾</div>
                <h3 className="text-xl font-semibold">No pets yet!</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Start by telling us about your first pet. We'd love to learn about their personality, needs, and what
                  makes them special.
                </p>
                <Button asChild className="mt-4">
                  <Link href="/questionnaire">Add Your First Pet</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Your Pets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <Card key={pet.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <span className="text-2xl">{getSpeciesEmoji(pet.species)}</span>
                        <span>{pet.name}</span>
                      </CardTitle>
                      <Badge variant="outline">{pet.species}</Badge>
                    </div>
                    <CardDescription>{pet.breed}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Age</p>
                        <p className="font-medium">{pet.age ? `${pet.age} years` : "Unknown"}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Gender</p>
                        <p className="font-medium capitalize">{pet.gender || "Unknown"}</p>
                      </div>
                    </div>

                    {pet.personality && (
                      <div>
                        <p className="text-muted-foreground text-sm">Personality</p>
                        <Badge variant="secondary" className="mt-1">
                          {formatPersonality(pet.personality)}
                        </Badge>
                      </div>
                    )}

                    {pet.activity && (
                      <div className="flex items-center space-x-2">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{formatActivity(pet.activity)} activity</span>
                      </div>
                    )}

                    {pet.health && (
                      <div>
                        <p className="text-muted-foreground text-sm">Health</p>
                        <Badge
                          variant={
                            pet.health === "excellent" ? "default" : pet.health === "good" ? "secondary" : "outline"
                          }
                          className="mt-1 capitalize"
                        >
                          {pet.health.replace("-", " ")}
                        </Badge>
                      </div>
                    )}

                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground">
                        Added {new Date(pet.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Add Another Pet CTA */}
        {pets.length > 0 && (
          <Card className="mt-8 bg-primary/5 border-primary/20">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">Have another pet?</h3>
              <p className="text-muted-foreground mb-4">
                Add more pets to your profile and help us understand all your furry family members.
              </p>
              <Button asChild>
                <Link href="/questionnaire">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Another Pet
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
