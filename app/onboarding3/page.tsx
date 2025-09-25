"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function Onboarding3() {
  const [petType, setPetType] = useState("")
  const [customPetType, setCustomPetType] = useState("")
  const [isOtherSelected, setIsOtherSelected] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    console.log("Onboarding3 session status:", status, "Session data:", session)
    if (status === "unauthenticated") {
      console.log("Unauthenticated, redirecting to signin")
      router.push("/auth/signin")
      setTimeout(() => {
        window.location.href = "/auth/signin"
      }, 100)
    }
  }, [status, router])

  const handlePetTypeSelect = (type: string) => {
    setPetType(type)
    setIsOtherSelected(type === "other")
    if (type !== "other") {
      setCustomPetType("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const finalPetType = petType === "other" ? customPetType.trim() : petType

    if (!finalPetType) {
      setError("Pet type is required")
      setIsLoading(false)
      return
    }

    try {
      console.log("Submitting pet type:", finalPetType)
      const response = await fetch("/api/onboarding/step3", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petType: finalPetType }),
        credentials: "include",
      })

      console.log("API response status:", response.status)
      const data = await response.json()
      console.log("API response data:", data)

      if (response.ok) {
        console.log("Navigating to /onboarding4")
        router.push("/onboarding4")
        setTimeout(() => {
          console.log("Fallback navigation triggered")
          window.location.href = "/onboarding4"
        }, 500)
      } else {
        console.error("API error:", data)
        setError(data.details || data.error || "Failed to save pet type")
      }
    } catch (error: any) {
      console.error("Error saving pet type:", error)
      setError(error.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (status === "loading") {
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
              <Link href="/onboarding2">
                <button className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors mr-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </Link>
              <div className="h-px bg-gray-700 w-20"></div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">Pet Type</div>
            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">What kind of pet do you have?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Select your pet type or specify if it’s something else.
              </p>
            </div>
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handlePetTypeSelect("dog")}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    petType === "dog"
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="font-medium">Dog</div>
                  <div className="text-sm opacity-75 mt-1">Man's best friend</div>
                </button>
                <button
                  type="button"
                  onClick={() => handlePetTypeSelect("cat")}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    petType === "cat"
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="font-medium">Cat</div>
                  <div className="text-sm opacity-75 mt-1">Furry feline friend</div>
                </button>
                <button
                  type="button"
                  onClick={() => handlePetTypeSelect("other")}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    petType === "other"
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="font-medium">Other</div>
                  <div className="text-sm opacity-75 mt-1">Specify a different pet type</div>
                </button>
                {isOtherSelected && (
                  <div>
                    <Input
                      type="text"
                      placeholder="Enter pet type (e.g., Bird, Rabbit)"
                      value={customPetType}
                      onChange={(e) => setCustomPetType(e.target.value)}
                      className="bg-gray-800 border-gray-700 text-gray-300"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  className="bg-white text-gray-900 hover:bg-gray-200 font-medium px-6 py-2 rounded-full"
                  disabled={isLoading || !petType || (petType === "other" && !customPetType.trim())}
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
          alt="Pet selection"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}