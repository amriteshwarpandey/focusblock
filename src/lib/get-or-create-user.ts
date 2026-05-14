import { currentUser } from "@clerk/nextjs/server"
import { prisma } from "@/lib/prisma"

export async function getOrCreateUser() {
  const clerkUser = await currentUser()
  if (!clerkUser) return null

  const existing = await prisma.user.findUnique({
    where: { clerkId: clerkUser.id },
  })

  if (existing) return existing

  // First time this user hits the app — create their DB record
  return await prisma.user.create({
    data: {
      clerkId: clerkUser.id,
      email: clerkUser.emailAddresses[0].emailAddress,
    },
  })
}