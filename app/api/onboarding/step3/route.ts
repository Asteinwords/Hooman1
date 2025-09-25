import { type NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    console.log("Received request to /api/onboarding/step3");
    const session = await getServerSession(authOptions);
    console.log("Session:", session);

    if (!session?.user?.email) {
      console.log("No session or user email found");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, email: true, name: true, experience: true },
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

    const { petType } = await request.json();
    console.log("Pet type received:", petType);

    if (!petType) {
      console.log("Pet type is missing");
      return NextResponse.json({ error: "Pet type is required" }, { status: 400 });
    }

    try {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: user.id },
          data: { petType },
        }),
        prisma.pet.create({
          data: {
            userId: user.id,
            name: "Unnamed Pet", // Placeholder, updated in step4
            species: petType,
          },
        }),
      ]);
      console.log("Transaction completed successfully");
    } catch (txError) {
      console.error("Transaction error:", txError);
      throw new Error("Failed to update pet type and create pet.");
    }

    const updatedUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { id: true, email: true, name: true, experience: true, petType: true },
    });
    console.log("Updated user:", updatedUser);

    return NextResponse.json({ message: "Pet type saved successfully", user: updatedUser }, { status: 200 });
  } catch (error: any) {
    console.error("Onboarding step 3 error:", error);
    return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
  }
}