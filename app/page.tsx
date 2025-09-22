import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 to-secondary/30">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-primary text-balance">Welcome to Hooman Pets</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Your companion for understanding and caring for your beloved pets. Share their story, track their needs,
              and build a stronger bond.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/auth/signup">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/auth/signin">Sign In</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🐕</span>
              </div>
              <h3 className="text-xl font-semibold">Pet Profiles</h3>
              <p className="text-muted-foreground">
                Create detailed profiles for each of your pets with their unique characteristics
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-semibold">Care Tracking</h3>
              <p className="text-muted-foreground">Answer questions about your pet's needs, health, and preferences</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">💝</span>
              </div>
              <h3 className="text-xl font-semibold">Better Bond</h3>
              <p className="text-muted-foreground">Understand your pet better and strengthen your relationship</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
