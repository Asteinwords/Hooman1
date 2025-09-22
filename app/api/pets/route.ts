import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const petData = await request.json()

    const pet = await prisma.pet.create({
      data: {
        userId: user.id,
        name: petData.name,
        species: petData.species,
        breed: petData.breed,
        age: petData.age,
        gender: petData.gender,
        personality: petData.personality,
        size: petData.size,
        activity: petData.activity,
        training: petData.training,
        health: petData.health,
        diet: petData.diet,
        living: petData.living,
        experience: petData.experience,
      },
    })

    return NextResponse.json({ message: "Pet profile created successfully", pet }, { status: 201 })
  } catch (error) {
    console.error("Pet creation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        pets: {
          orderBy: { createdAt: "desc" },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({ pets: user.pets }, { status: 200 })
  } catch (error) {
    console.error("Pets fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
