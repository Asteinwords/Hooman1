"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export default function Onboarding3() {
  const [petType, setPetType] = useState("")
  const [otherPet, setOtherPet] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const finalPetType = petType === "other" ? otherPet : petType

    if (!finalPetType.trim()) {
      setIsLoading(false)
      return
    }

    try {
      // Here you could save the user's pet type to their profile
      // For now, we'll just redirect to dashboard
      localStorage.setItem("userPetType", finalPetType)
      router.push("/dashboard")
    } catch (error) {
      console.error("Error saving user data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePetTypeSelect = (selectedPetType: string) => {
    setPetType(selectedPetType)
    if (selectedPetType !== "other") {
      setOtherPet("")
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-900">
      {/* Left Panel - Onboarding Form */}
      <div className="w-full lg:w-1/2 flex items-start justify-start p-8 lg:p-12">
        <div className="w-full max-w-sm space-y-8 mt-8">
          {/* Hand Logo */}
          <div className="flex items-center space-x-4 mb-8">
            <Image
              src="/handlogo.png"
              alt="Hand Logo"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>

          {/* Progress Indicator with Back Navigation */}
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

          {/* Pet Type Section */}
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">Pet Basics</div>

            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">What kind of pet do you have?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Is your pet a cat, dog or something else? This helps us adjust our advice perfectly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                {/* Cat Option */}
                <button
                  type="button"
                  onClick={() => handlePetTypeSelect("cat")}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    petType === "cat"
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                        {petType === "cat" && (
                          <circle cx="12" cy="12" r="3" fill="white"/>
                        )}
                      </svg>
                    </div>
                    <div className="font-medium">Cat</div>
                  </div>
                </button>

                {/* Dog Option */}
                <button
                  type="button"
                  onClick={() => handlePetTypeSelect("dog")}
                  className={`w-full p-4 rounded-lg border text-left transition-colors ${
                    petType === "dog"
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                        {petType === "dog" && (
                          <circle cx="12" cy="12" r="3" fill="white"/>
                        )}
                      </svg>
                    </div>
                    <div className="font-medium">Dog</div>
                  </div>
                </button>

                {/* Other Option */}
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
                  <div className="text-sm opacity-75 mt-1">Bird, fish, reptile, or another type of pet</div>
                </button>

                {/* Other Pet Input */}
                {petType === "other" && (
                  <div className="space-y-2">
                    <Input
                      id="otherPet"
                      type="text"
                      placeholder="Please specify your pet type"
                      value={otherPet}
                      onChange={(e) => setOtherPet(e.target.value)}
                      required
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-purple-500 h-10"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  className="bg-white text-gray-900 hover:bg-gray-200 font-medium px-6 py-2 rounded-full"
                  disabled={isLoading || !petType || (petType === "other" && !otherPet.trim())}
                >
                  {isLoading ? "Saving..." : "Next"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Right Panel - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <Image
          src="/onboardingimg3.png"
          alt="Happy dog"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}
