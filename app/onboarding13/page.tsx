"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const routineOptions = [
  "Morning Walk",
  "Morning Feeding",
  "Training Session",
  "Vaccination",
  "Vet Checkup",
  "Regular Grooming",
  "Evening Walk",
  "Evening Feeding",
  "Dental Care",
  "Medication",
  "Brain Games",
  "Playtime",
  "Add More",
]

export default function Onboarding13() {
  const [routines, setRoutines] = useState<string[]>([])
  const [customRoutine, setCustomRoutine] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [petName, setPetName] = useState("")
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    console.log("Onboarding13 session status:", status, "Session data:", session)
    if (status === "unauthenticated") {
      console.log("Unauthenticated, redirecting to signin")
      router.push("/auth/signin")
      setTimeout(() => {
        window.location.href = "/auth/signin"
      }, 100)
    } else if (status === "authenticated") {
      const fetchPetData = async () => {
        try {
          const response = await fetch("/api/onboarding/step13", {
            method: "GET",
            credentials: "include",
          })
          const data = await response.json()
          if (response.ok && data.pet) {
            setPetName(data.pet.name)
            setRoutines(data.pet.routines || [])
          } else {
            console.error("Failed to fetch pet data:", data)
            setError("Failed to load pet information")
          }
        } catch (error: any) {
          console.error("Error fetching pet data:", error)
          setError("Something went wrong. Please try again.")
        }
      }
      fetchPetData()
    }
  }, [status, router])

  const handleRoutineToggle = (option: string) => {
    if (option === "Add More") {
      if (routines.includes("Add More")) {
        setRoutines(routines.filter((item) => item !== "Add More" && !item.startsWith("Custom: ")))
        setCustomRoutine("")
      } else {
        setRoutines([...routines, "Add More"])
      }
    } else {
      setRoutines((prev) =>
        prev.includes(option)
          ? prev.filter((item) => item !== option)
          : [...prev, option]
      )
    }
  }

  const handleCustomRoutineChange = (value: string) => {
    setCustomRoutine(value)
    if (routines.includes("Add More")) {
      setRoutines((prev) =>
        prev.filter((item) => !item.startsWith("Custom: ")).concat([`Custom: ${value.trim()}`])
      )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const finalRoutines = routines.filter((item) => item !== "Add More" || customRoutine.trim())
    if (finalRoutines.length === 0) {
      setError("Please select at least one routine or specify a custom one")
      setIsLoading(false)
      return
    }

    try {
      console.log("Submitting routines:", finalRoutines)
      const response = await fetch("/api/onboarding/step13", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ routines: finalRoutines }),
        credentials: "include",
      })

      console.log("API response status:", response.status)
      const data = await response.json()
      console.log("API response data:", data)

      if (response.ok) {
        console.log("Navigating to /dashboard")
        router.push("/dashboard")
        setTimeout(() => {
          console.log("Fallback navigation triggered")
          window.location.href = "/dashboard"
        }, 500)
      } else {
        console.error("API error:", data)
        setError(data.details || data.error || "Failed to save routines")
      }
    } catch (error: any) {
      console.error("Error saving routines:", error)
      setError(error.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (status === "loading" || !petName) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen flex bg-gray-900">
      <div className="w-full lg:w-1/2 flex items-start justify-start p-8 lg:p-12">
        <div className="w-full max-w-sm space-y-8 mt-8">
          <div className="flex items-center space-x-4 mb-8">
            <Image
              src="/handlogo.png"
              alt="Hand Logo"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
          <div className="flex items-center mb-8">
            <div className="flex items-center">
              <Link href="/onboarding12">
                <button className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors mr-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </Link>
              <div className="h-px bg-gray-700 w-20"></div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">Known Routines</div>
            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">What are {petName}’s known routines?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Select all that apply to help us understand your pet’s schedule.
              </p>
            </div>
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                {routineOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleRoutineToggle(option)}
                    className={`w-full p-4 rounded-lg border text-left transition-colors ${
                      routines.includes(option) || routines.some((item) => item.startsWith("Custom: ") && option === "Add More")
                        ? "bg-purple-600 border-purple-600 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                    }`}
                  >
                    <div className="font-medium">{option}</div>
                  </button>
                ))}
                {routines.includes("Add More") && (
                  <div>
                    <Input
                      type="text"
                      placeholder="Specify custom routine"
                      value={customRoutine}
                      onChange={(e) => handleCustomRoutineChange(e.target.value)}
                      className="bg-gray-800 border-gray-700 text-gray-300"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  className="bg-white text-gray-900 hover:bg-gray-200 font-medium px-6 py-2 rounded-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Next"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <Image
          src="/onboardingimg4.png"
          alt="Known routines selection"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}