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

export default function Onboarding() {
  const [fullName, setFullName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!fullName.trim()) {
      setError("Full name is required")
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch("/api/onboarding/step1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fullName }),
      })

      if (response.ok) {
        router.push("/onboarding2")
      } else {
        const data = await response.json()
        setError(data.error || "Failed to save full name")
      }
    } catch (error) {
      console.error("Error saving user data:", error)
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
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
              <Link href="/auth/signin">
                <button className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors mr-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </Link>
              <div className="h-px bg-gray-700 w-20"></div>
            </div>
          </div>

          {/* User Profile Section */}
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">User Profile</div>

            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">What is your full name?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tell us your full name so we can greet you in a friendly, personal way.
              </p>
            </div>

            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your name here"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-purple-500 h-10"
                />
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

      {/* Right Panel - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <Image
          src="/onboardingimg1.png"
          alt="Cute cats"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}