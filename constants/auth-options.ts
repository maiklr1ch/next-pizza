
import { prisma } from "@@/prisma/prisma-client";
import { UserRole } from "@prisma/client";
import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { compare, hash } from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "E-Mail", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials)
          return null

        const values = {
          email: credentials.email
        }

        const user = await prisma.user.findFirst({ where: values })

        if (!user)
          return null

        const isValidPassword = await compare(credentials.password, user.password)

        if (!isValidPassword)
          return null

        if (!user.verified)
          return null

        return {
          id: String(user.id),
          email: user.email,
          fullName: user.fullName,
          role: user.role
        }
      }
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
      profile(profile) {
        return {
          id: profile.id.toString(),
          email: profile.email,
          fullName: profile.fullName,
          image: profile.avatar_url,
          role: UserRole.USER
        }
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ""
    })
  ],
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async signIn({ user, account }) {
      try {
        if (account?.provider === "credentials")
          return true

        if (!user.email)
          return false

        const findUser = await prisma.user.findFirst({
          where: {
            OR: [
              { provider: account?.provider, providerId: account?.providerAccountId },
              { email: user.email }
            ]
          }
        })

        if (findUser) {
          await prisma.user.update({
            where: {
              id: findUser.id
            },
            data: {
              provider: account?.provider,
              providerId: account?.providerAccountId
            }
          })
          return true
        }

        await prisma.user.create({
          data: {
            email: user.email,
            fullName: user.name ?? "User #" + user.id,
            verified: true,
            password: await hash(user.id.toString(), 10),
            provider: account?.provider,
            providerId: account?.providerAccountId
          }
        })
        return true
      } catch (err) {
        console.log('[SignIN Error] ', err)
        return false
      }
    },
    async jwt({ token }) {
      if (!token.email)
        return token

      const findUser = await prisma.user.findFirst({ where: { email: token.email } })

      if (findUser) {
        token.id = String(findUser.id)
        token.email = findUser.email
        token.fullName = findUser.fullName
        token.role = findUser.role
      }

      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id
        session.user.role = token.role
      }

      return session
    }
  }
}