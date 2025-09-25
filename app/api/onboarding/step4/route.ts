import { type NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    console.log("Received request to /api/onboarding/step4");
    const session = await getServerSession(authOptions);
    console.log("Session:", session);

    if (!session?.user?.email) {
      console.log("No session or user email found");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, email: true, name: true, petType: true },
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

    const { petName } = await request.json();
    console.log("Pet name received:", petName);

    if (!petName) {
      console.log("Pet name is missing");
      return NextResponse.json({ error: "Pet name is required" }, { status: 400 });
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
          data: { name: petName },
        }),
      ]);
      console.log("Transaction completed successfully");
    } catch (txError) {
      console.error("Transaction error:", txError);
      throw new Error("Failed to update pet name.");
    }

    const updatedPet = await prisma.pet.findUnique({
      where: { id: pet.id },
      select: { id: true, name: true, species: true },
    });
    console.log("Updated pet:", updatedPet);

    return NextResponse.json({ message: "Pet name saved successfully", pet: updatedPet }, { status: 200 });
  } catch (error: any) {
    console.error("Onboarding step 4 error:", error);
    return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
  }
}