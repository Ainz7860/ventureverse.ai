import NextAuth from "next-auth";

// Auth configuration populated in Phase 2
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [],
  session: { strategy: "jwt" },
});
