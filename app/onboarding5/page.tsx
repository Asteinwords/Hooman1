"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const breedsData = {
  dog: [
    "Affenpinscher", "Afghan Hound", "Airedale Terrier", "Akita", "Alaskan Malamute", "American Bulldog",
    "American Eskimo Dog", "American Foxhound", "American Pit Bull Terrier", "American Staffordshire Terrier",
    "Anatolian Shepherd Dog", "Appenzeller Sennenhund", "Australian Cattle Dog", "Australian Shepherd",
    "Australian Terrier", "Azawakh", "Barbet", "Basenji", "Basset Hound", "Beagle", "Bearded Collie",
    "Beauceron", "Bedlington Terrier", "Belgian Laekenois", "Belgian Malinois", "Belgian Sheepdog",
    "Belgian Tervuren", "Bergamasco Sheepdog", "Berger Picard", "Bernese Mountain Dog", "Bichon Frise",
    "Black and Tan Coonhound", "Bloodhound", "Bluetick Coonhound", "Boerboel", "Bolognese", "Border Collie",
    "Border Terrier", "Borzoi", "Boston Terrier", "Bouvier des Flandres", "Boxer", "Boykin Spaniel",
    "Bracco Italiano", "Briard", "Brittany", "Brussels Griffon", "Bull Terrier", "Bulldog", "Bullmastiff",
    "Cairn Terrier", "Canaan Dog", "Cane Corso", "Cardigan Welsh Corgi", "Cavalier King Charles Spaniel",
    "Cesky Terrier", "Chesapeake Bay Retriever", "Chihuahua", "Chinese Crested", "Chinese Shar-Pei", "Chinook",
    "Chow Chow", "Clumber Spaniel", "Cocker Spaniel", "Collie", "Coton de Tulear", "Curly-Coated Retriever",
    "Dachshund", "Dalmatian", "Dandie Dinmont Terrier", "Doberman Pinscher", "Dogo Argentino", "Dog de Bordeaux",
    "Dutch Shepherd", "English Cocker Spaniel", "English Foxhound", "English Setter", "English Springer Spaniel",
    "Entlebucher Mountain Dog", "Field Spaniel", "Finnish Lapphund", "Finnish Spitz", "Flat-Coated Retriever",
    "French Bulldog", "German Pinscher", "German Shepherd", "German Shorthaired Pointer", "German Wirehaired Pointer",
    "Giant Schnauzer", "Glen of Imaal Terrier", "Golden Retriever", "Gordon Setter", "Great Dane", "Great Pyrenees",
    "Greater Swiss Mountain Dog", "Greyhound", "Harrier", "Havanese", "Ibizan Hound", "Icelandic Sheepdog",
    "Irish Red and White Setter", "Irish Setter", "Irish Terrier", "Irish Water Spaniel", "Irish Wolfhound",
    "Italian Greyhound", "Jack Russell Terrier", "Japanese Chin", "Keeshond", "Kerry Blue Terrier", "Komondor",
    "Kuvasz", "Labradoodle", "Labrador Retriever", "Lakeland Terrier", "Leonberger", "Lhasa Apso", "Lowchen",
    "Maltese", "Manchester Terrier", "Mastiff", "Miniature American Shepherd", "Miniature Bull Terrier",
    "Miniature Pinscher", "Miniature Schnauzer", "Neapolitan Mastiff", "Newfoundland", "Norfolk Terrier",
    "Norwegian Buhund", "Norwegian Elkhound", "Norwegian Lundehund", "Norwich Terrier",
    "Nova Scotia Duck Tolling Retriever", "Old English Sheepdog", "Otterhound", "Papillon", "Parson Russell Terrier",
    "Pekingese", "Pembroke Welsh Corgi", "Petit Basset Griffon Vendeen", "Pharaoh Hound", "Plott Hound", "Pointer",
    "Polish Lowland Sheepdog", "Pomeranian", "Poodle", "Portuguese Podengo", "Portuguese Water Dog", "Pug", "Puli",
    "Pumi", "Rat Terrier", "Redbone Coonhound", "Rhodesian Ridgeback", "Rottweiler", "Russell Terrier",
    "Saint Bernard", "Saluki", "Samoyed", "Schipperke", "Scottish Deerhound", "Scottish Terrier", "Sealyham Terrier",
    "Shetland Sheepdog", "Shiba Inu", "Shih Tzu", "Siberian Husky", "Silky Terrier", "Skye Terrier", "Sloughi",
    "Soft Coated Wheaten Terrier", "Spanish Water Dog", "Spinone Italiano", "Staffordshire Bull Terrier",
    "Standard Schnauzer", "Sussex Spaniel", "Swedish Vallhund", "Tibetan Mastiff", "Tibetan Spaniel",
    "Tibetan Terrier", "Toy Fox Terrier", "Treeing Walker Coonhound", "Vizsla", "Weimaraner", "Welsh Springer Spaniel",
    "Welsh Terrier", "West Highland White Terrier", "Whippet", "Wire Fox Terrier", "Wirehaired Pointing Griffon",
    "Wirehaired Vizsla", "Xoloitzcuintli", "Yorkshire Terrier", "Mixed/Unknown", "Other"
  ],
  cat: [
    "Abyssinian", "American Bobtail", "American Curl", "American Shorthair", "American Wirehair", "Balinese",
    "Bengal", "Birman", "Bombay", "British Longhair", "British Shorthair", "Burmese", "Burmilla", "Chartreux",
    "Chausie", "Cornish Rex", "Cymric", "Devon Rex", "Egyptian Mau", "Exotic Shorthair", "Havana Brown",
    "Himalayan", "Japanese Bobtail", "Javanese", "Korat", "LaPerm", "Maine Coon", "Manx", "Munchkin",
    "Nebelung", "Norwegian Forest", "Ocicat", "Oriental", "Persian", "Peterbald", "Pixiebob", "Ragdoll",
    "Russian Blue", "Savannah", "Scottish Fold", "Selkirk Rex", "Siamese", "Siberian", "Singapura",
    "Snowshoe", "Somali", "Sphynx", "Tonkinese", "Toyger", "Turkish Angora", "Turkish Van",
    "Mixed/Unknown", "Other"
  ]
};

export default function Onboarding5() {
  const [breed, setBreed] = useState("")
  const [customBreed, setCustomBreed] = useState("")
  const [isOtherSelected, setIsOtherSelected] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [petName, setPetName] = useState("")
  const [petType, setPetType] = useState("")
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    console.log("Onboarding5 session status:", status, "Session data:", session)
    if (status === "unauthenticated") {
      console.log("Unauthenticated, redirecting to signin")
      router.push("/auth/signin")
      setTimeout(() => {
        window.location.href = "/auth/signin"
      }, 100)
    } else if (status === "authenticated") {
      const fetchPetData = async () => {
        try {
          const response = await fetch("/api/onboarding/step5", {
            method: "GET",
            credentials: "include",
          })
          const data = await response.json()
          if (response.ok && data.pet) {
            setPetName(data.pet.name)
            setPetType(data.pet.species)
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

  const handleBreedSelect = (value: string) => {
    setBreed(value)
    setIsOtherSelected(value === "Other")
    if (value !== "Other") {
      setCustomBreed("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const finalBreed = breed === "Other" ? customBreed.trim() : breed

    if (!finalBreed) {
      setError("Breed is required")
      setIsLoading(false)
      return
    }

    try {
      console.log("Submitting breed:", finalBreed)
      const response = await fetch("/api/onboarding/step5", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ breed: finalBreed }),
        credentials: "include",
      })

      console.log("API response status:", response.status)
      const data = await response.json()
      console.log("API response data:", data)

      if (response.ok) {
        console.log("Navigating to /onboarding6")
        router.push("/onboarding6")
        setTimeout(() => {
          console.log("Fallback navigation triggered")
          window.location.href = "/onboarding6"
        }, 500)
      } else {
        console.error("API error:", data)
        setError(data.details || data.error || "Failed to save breed")
      }
    } catch (error: any) {
      console.error("Error saving breed:", error)
      setError(error.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (status === "loading" || !petName || !petType) {
    return <div>Loading...</div>
  }

  const availableBreeds = petType.toLowerCase() === "dog" || petType.toLowerCase() === "cat"
    ? breedsData[petType.toLowerCase() as "dog" | "cat"]
    : ["Mixed/Unknown", "Other"]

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
              <Link href="/onboarding4">
                <button className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors mr-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </Link>
              <div className="h-px bg-gray-700 w-20"></div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-gray-400 text-xs font-medium uppercase tracking-wide">Pet Breed</div>
            <div className="space-y-3">
              <h1 className="text-xl font-bold text-white">What is {petName}’s breed?</h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Select the breed for your pet to get tailored recommendations.
              </p>
            </div>
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Select onValueChange={handleBreedSelect} value={breed}>
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-gray-300">
                    <SelectValue placeholder="Select a breed" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700 text-gray-300 max-h-60 overflow-y-auto">
                    {availableBreeds.map((breedOption) => (
                      <SelectItem key={breedOption} value={breedOption} className="hover:bg-gray-700">
                        {breedOption}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {isOtherSelected && (
                  <div>
                    <Input
                      type="text"
                      placeholder="Enter custom breed"
                      value={customBreed}
                      onChange={(e) => setCustomBreed(e.target.value)}
                      className="bg-gray-800 border-gray-700 text-gray-300"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  className="bg-white text-gray-900 hover:bg-gray-200 font-medium px-6 py-2 rounded-full"
                  disabled={isLoading || !breed || (breed === "Other" && !customBreed.trim())}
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
          alt="Pet breed selection"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}