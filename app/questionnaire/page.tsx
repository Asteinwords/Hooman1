"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"

interface PetFormData {
  name: string
  species: string
  breed: string
  age: string
  gender: string
  personality: string
  size: string
  activity: string
  training: string
  health: string
  diet: string
  living: string
  experience: string
}

export default function Questionnaire() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState<PetFormData>({
    name: "",
    species: "",
    breed: "",
    age: "",
    gender: "",
    personality: "",
    size: "",
    activity: "",
    training: "",
    health: "",
    diet: "",
    living: "",
    experience: "",
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (status === "unauthenticated") {
    router.push("/auth/signin")
    return null
  }

  const handleInputChange = (field: keyof PetFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/pets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          age: formData.age ? Number.parseInt(formData.age) : null,
        }),
      })

      if (response.ok) {
        router.push("/dashboard")
      } else {
        const data = await response.json()
        setError(data.error || "Failed to save pet information")
      }
    } catch (error) {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.species && formData.breed
      case 2:
        return formData.age && formData.gender && formData.personality
      case 3:
        return formData.size && formData.activity && formData.training
      case 4:
        return formData.health && formData.diet && formData.living && formData.experience
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 to-secondary/30 p-4">
      <div className="container mx-auto max-w-2xl py-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-primary">Tell Us About Your Pet</CardTitle>
            <CardDescription>Help us understand your furry friend better</CardDescription>
            <div className="mt-4">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground mt-2">
                Step {currentStep} of {totalSteps}
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Basic Information</h3>

                <div className="space-y-2">
                  <Label htmlFor="name">What's your pet's name?</Label>
                  <Input
                    id="name"
                    placeholder="Enter your pet's name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="species">What type of animal is your pet?</Label>
                  <Select value={formData.species} onValueChange={(value) => handleInputChange("species", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select species" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dog">Dog</SelectItem>
                      <SelectItem value="cat">Cat</SelectItem>
                      <SelectItem value="bird">Bird</SelectItem>
                      <SelectItem value="rabbit">Rabbit</SelectItem>
                      <SelectItem value="hamster">Hamster</SelectItem>
                      <SelectItem value="fish">Fish</SelectItem>
                      <SelectItem value="reptile">Reptile</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="breed">What breed is your pet?</Label>
                  <Input
                    id="breed"
                    placeholder="Enter breed (or mix if applicable)"
                    value={formData.breed}
                    onChange={(e) => handleInputChange("breed", e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Personal Details */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Personal Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="age">How old is your pet? (in years)</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <Label>What's your pet's gender?</Label>
                  <RadioGroup value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="unknown" id="unknown" />
                      <Label htmlFor="unknown">Unknown</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>How would you describe your pet's personality?</Label>
                  <Select
                    value={formData.personality}
                    onValueChange={(value) => handleInputChange("personality", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select personality type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="playful">Playful & Energetic</SelectItem>
                      <SelectItem value="calm">Calm & Relaxed</SelectItem>
                      <SelectItem value="social">Social & Friendly</SelectItem>
                      <SelectItem value="independent">Independent</SelectItem>
                      <SelectItem value="anxious">Anxious or Nervous</SelectItem>
                      <SelectItem value="protective">Protective</SelectItem>
                      <SelectItem value="curious">Curious & Adventurous</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 3: Physical & Activity */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Physical & Activity</h3>

                <div className="space-y-2">
                  <Label>What size is your pet?</Label>
                  <Select value={formData.size} onValueChange={(value) => handleInputChange("size", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (under 25 lbs)</SelectItem>
                      <SelectItem value="medium">Medium (25-60 lbs)</SelectItem>
                      <SelectItem value="large">Large (60-100 lbs)</SelectItem>
                      <SelectItem value="extra-large">Extra Large (over 100 lbs)</SelectItem>
                      <SelectItem value="tiny">Tiny (pocket pets)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>What's your pet's activity level?</Label>
                  <Select value={formData.activity} onValueChange={(value) => handleInputChange("activity", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Prefers lounging and short walks</SelectItem>
                      <SelectItem value="moderate">Moderate - Enjoys daily walks and some play</SelectItem>
                      <SelectItem value="high">High - Needs lots of exercise and stimulation</SelectItem>
                      <SelectItem value="very-high">Very High - Athletic, needs intense activity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>What's your pet's training level?</Label>
                  <Select value={formData.training} onValueChange={(value) => handleInputChange("training", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select training level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No formal training</SelectItem>
                      <SelectItem value="basic">Basic commands (sit, stay, come)</SelectItem>
                      <SelectItem value="intermediate">Intermediate training</SelectItem>
                      <SelectItem value="advanced">Advanced training</SelectItem>
                      <SelectItem value="professional">Professional/Service training</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 4: Health & Lifestyle */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Health & Lifestyle</h3>

                <div className="space-y-2">
                  <Label>How would you rate your pet's overall health?</Label>
                  <Select value={formData.health} onValueChange={(value) => handleInputChange("health", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select health status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent - No health issues</SelectItem>
                      <SelectItem value="good">Good - Minor issues, well managed</SelectItem>
                      <SelectItem value="fair">Fair - Some ongoing health concerns</SelectItem>
                      <SelectItem value="needs-attention">Needs Attention - Significant health issues</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>What type of diet does your pet have?</Label>
                  <Select value={formData.diet} onValueChange={(value) => handleInputChange("diet", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select diet type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dry-food">Dry food/kibble</SelectItem>
                      <SelectItem value="wet-food">Wet/canned food</SelectItem>
                      <SelectItem value="raw">Raw diet</SelectItem>
                      <SelectItem value="mixed">Mixed diet</SelectItem>
                      <SelectItem value="prescription">Prescription diet</SelectItem>
                      <SelectItem value="homemade">Homemade meals</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>What's your living situation?</Label>
                  <Select value={formData.living} onValueChange={(value) => handleInputChange("living", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select living situation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house-no-yard">House without yard</SelectItem>
                      <SelectItem value="house-small-yard">House with small yard</SelectItem>
                      <SelectItem value="house-large-yard">House with large yard</SelectItem>
                      <SelectItem value="farm">Farm or rural property</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>What's your experience level as a pet owner?</Label>
                  <Select value={formData.experience} onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="first-time">First-time pet owner</SelectItem>
                      <SelectItem value="some">Some experience with pets</SelectItem>
                      <SelectItem value="experienced">Very experienced pet owner</SelectItem>
                      <SelectItem value="professional">Professional (vet, trainer, breeder)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                Previous
              </Button>

              {currentStep < totalSteps ? (
                <Button onClick={handleNext} disabled={!isStepValid()}>
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!isStepValid() || isLoading}>
                  {isLoading ? "Saving..." : "Complete Profile"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
