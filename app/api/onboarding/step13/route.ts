import { type NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function GET(request: NextRequest) {
  try {
    console.log("Received GET request to /api/onboarding/step13");
    const session = await getServerSession(authOptions);
    console.log("Session:", session);

    if (!session?.user?.email) {
      console.log("No session or user email found");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, petType: true },
    }).catch((error) => {
      if (error instanceof Prisma.PrismaClientInitializationError) {
        console.error("Database connection error:", error.message);
        throw new Error("Failed to connect to the database.");
      }
      throw error;
    });
    console.log("User found:", user);

    if (!user) {
      console.log("User not found for email:", session.user.email);
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const pet = await prisma.pet.findFirst({
      where: { userId: user.id, species: user.petType },
      select: { id: true, name: true, routines: true },
    });

    if (!pet) {
      console.log("Pet not found for user:", user.id);
      return NextResponse.json({ error: "Pet not found" }, { status: 404 });
    }

    console.log("Pet data:", pet);
    return NextResponse.json({ pet }, { status: 200 });
  } catch (error: any) {
    console.error("Onboarding step 13 GET error:", error);
    return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("Received POST request to /api/onboarding/step13");
    const session = await getServerSession(authOptions);
    console.log("Session:", session);

    if (!session?.user?.email) {
      console.log("No session or user email found");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, petType: true },
    }).catch((error) => {
      if (error instanceof Prisma.PrismaClientInitializationError) {
        console.error("Database connection error:", error.message);
        throw new Error("Failed to connect to the database.");
      }
      throw error;
    });
    console.log("User found:", user);

    if (!user) {
      console.log("User not found for email:", session.user.email);
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { routines } = await request.json();
    console.log("Routines received:", routines);

    if (!Array.isArray(routines) || routines.length === 0) {
      console.log("Invalid routines provided");
      return NextResponse.json({ error: "At least one routine is required" }, { status: 400 });
    }

    const pet = await prisma.pet.findFirst({
      where: { userId: user.id, species: user.petType },
      select: { id: true },
    });

    if (!pet) {
      console.log("Pet not found for user:", user.id);
      return NextResponse.json({ error: "Pet not found" }, { status: 404 });
    }

    try {
      await prisma.$transaction([
        prisma.pet.update({
          where: { id: pet.id },
          data: { routines },
        }),
      ]);
      console.log("Transaction completed successfully");
    } catch (txError) {
      console.error("Transaction error:", txError);
      throw new Error("Failed to update pet routines.");
    }

    const updatedPet = await prisma.pet.findUnique({
      where: { id: pet.id },
      select: { id: true, name: true, species: true, routines: true },
    });
    console.log("Updated pet:", updatedPet);

    return NextResponse.json({ message: "Routines saved successfully", pet: updatedPet }, { status: 200 });
  } catch (error: any) {
    console.error("Onboarding step 13 error:", error);
    return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
  }
}