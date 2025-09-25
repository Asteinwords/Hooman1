"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const priorityOptions = [
  "Daily Care Tips",
  "Exercise & Play Ideas",
  "Nutritional & Diet Advice",
  "Grooming & Hygiene Routines",
  "Other",
]

export default function Onboarding12() {
  const [priorities, setPriorities] = useState<string[]>([])
  const [customPriority, setCustomPriority] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [petName, setPetName] = useState("")
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    console.log("Onboarding12 session status:", status, "Session data:", session)
    if (status === "unauthenticated") {
      console.log("Unauthenticated, redirecting to signin")
      router.push("/auth/signin")
      setTimeout(() => {
        window.location.href = "/auth/signin"
      }, 100)
    } else if (status === "authenticated") {
      const fetchPetData = async () => {
        try {
          const response = await fetch("/api/onboarding/step12", {
            method: "GET",
            credentials: "include",
          })
          const data = await response.json()
          if (response.ok && data.pet) {
            setPetName(data.pet.name)
            setPriorities(data.pet.priorities || [])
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

  const handlePriorityToggle = (option: string) => {
    if (option === "Other") {
      if (priorities.includes("Other")) {
        setPriorities(priorities.filter((item) => item !== "Other" && !item.startsWith("Other: ")))
        setCustomPriority("")
      } else {
        setPriorities([...priorities, "Other"])
      }
    } else {
      setPriorities((prev) =>
        prev.includes(option)
          ? prev.filter((item) => item !== option)
          : [...prev, option]
      )
    }
  }

  const handleCustomPriorityChange = (value: string) => {
    setCustomPriority(value)
    if (priorities.includes("Other")) {
      setPriorities((prev) =>
        prev.filter((item) => !item.startsWith("Other: ")).concat([`Other: ${value.trim()}`])
      )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const finalPriorities = priorities.filter((item) => item !== "Other" || customPriority.trim())
    if (finalPriorities.length === 0) {
      setError("Please select at least one priority or specify a custom one")
      setIsLoading(false)
      return
    }

    try {
      console.log("Submitting priorities:", finalPriorities)
      const response = await fetch("/api/onboarding/step12", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priorities: finalPriorities }),
        credentials: "include",
      })

      console.log("API response status:", response.status)
      const data = await response.json()
      console.log("API response data:", data)

      if (response.ok) {
        console.log("Navigating to /onboarding13")
        router.push("/onboarding13")
        setTimeout(() => {
          console.log("Fallback navigation triggered")
          window.location.href = "/onboarding13"
        }, 500)
      } else {
        console.error("API error:", data)
        setError(data.details || data.error || "Failed to save priorities")
      }
    } catch (error: any) {
      console.error("Error saving priorities:", error)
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
              <Link href="/onboarding11">
                <button className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors mr-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </Link>
              <div className="h-px bg-gray-700 w-20"></div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">Top Priorities</div>
            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">What are your top priorities for {petName}?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Select all that apply to customize your experience.
              </p>
            </div>
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                {priorityOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handlePriorityToggle(option)}
                    className={`w-full p-4 rounded-lg border text-left transition-colors ${
                      priorities.includes(option) || priorities.some((item) => item.startsWith("Other: ") && option === "Other")
                        ? "bg-purple-600 border-purple-600 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                    }`}
                  >
                    <div className="font-medium">{option}</div>
                  </button>
                ))}
                {priorities.includes("Other") && (
                  <div>
                    <Input
                      type="text"
                      placeholder="Specify other priority"
                      value={customPriority}
                      onChange={(e) => handleCustomPriorityChange(e.target.value)}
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
          alt="Top priorities selection"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}