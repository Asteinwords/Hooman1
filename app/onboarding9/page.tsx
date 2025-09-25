"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function Onboarding9() {
  const [spayed, setSpayed] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [petName, setPetName] = useState("")
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    console.log("Onboarding9 session status:", status, "Session data:", session)
    if (status === "unauthenticated") {
      console.log("Unauthenticated, redirecting to signin")
      router.push("/auth/signin")
      setTimeout(() => {
        window.location.href = "/auth/signin"
      }, 100)
    } else if (status === "authenticated") {
      const fetchPetData = async () => {
        try {
          const response = await fetch("/api/onboarding/step9", {
            method: "GET",
            credentials: "include",
          })
          const data = await response.json()
          if (response.ok && data.pet) {
            setPetName(data.pet.name)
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

  const handleSpayedSelect = (value: boolean) => {
    setSpayed(value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (spayed === null) {
      setError("Please select spayed/neutered status")
      setIsLoading(false)
      return
    }

    try {
      console.log("Submitting spayed:", spayed)
      const response = await fetch("/api/onboarding/step9", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spayed }),
        credentials: "include",
      })

      console.log("API response status:", response.status)
      const data = await response.json()
      console.log("API response data:", data)

      if (response.ok) {
        console.log("Navigating to /onboarding10")
        router.push("/onboarding10")
        setTimeout(() => {
          console.log("Fallback navigation triggered")
          window.location.href = "/onboarding10"
        }, 500)
      } else {
        console.error("API error:", data)
        setError(data.details || data.error || "Failed to save spayed/neutered status")
      }
    } catch (error: any) {
      console.error("Error saving spayed status:", error)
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
              <Link href="/onboarding8">
                <button className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors mr-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </Link>
              <div className="h-px bg-gray-700 w-20"></div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">Spayed/Neutered</div>
            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">Is {petName} spayed or neutered?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Let us know if your pet is spayed or neutered to provide appropriate care advice.
              </p>
            </div>
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleSpayedSelect(true)}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    spayed === true
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="font-medium">Yes</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleSpayedSelect(false)}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    spayed === false
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="font-medium">No</div>
                </button>
              </div>
              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  className="bg-white text-gray-900 hover:bg-gray-200 font-medium px-6 py-2 rounded-full"
                  disabled={isLoading || spayed === null}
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
          alt="Spayed/neutered selection"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}