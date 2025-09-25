import { type NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    console.log("Received request to /api/onboarding/step2");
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

    const { experience } = await request.json();
    console.log("Experience received:", experience);

    if (!experience) {
      console.log("Experience level is missing");
      return NextResponse.json({ error: "Experience level is required" }, { status: 400 });
    }

    try {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: user.id },
          data: { experience },
        }),
      ]);
      console.log("Transaction completed successfully");
    } catch (txError) {
      console.error("Transaction error:", txError);
      throw new Error("Failed to update user experience.");
    }

    const updatedUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { id: true, email: true, name: true, experience: true, petType: true },
    });
    console.log("Updated user:", updatedUser);

    return NextResponse.json({ message: "Experience level saved successfully", user: updatedUser }, { status: 200 });
  } catch (error: any) {
    console.error("Onboarding step 2 error:", error);
    return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
  }
}