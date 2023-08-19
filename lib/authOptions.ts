
import GoogleProvider from 'next-auth/providers/google'
import clientPromise from '@/lib/mongodb';
import { MongoDBAdapter } from '@next-auth/mongodb-adapter'
import { Session, Account, SessionStrategy } from 'next-auth';
import { JWT } from "next-auth/jwt";
import { mongooseConnect } from './mongoose';


export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: "REDACTED_GOOGLE_CLIENT_ID",
      clientSecret: "REDACTED_GOOGLE_CLIENT_SECRET",
    }),

  ],

  session: {
    strategy: 'jwt' as SessionStrategy,
  },
  pages: {
    signIn: "/"
  }
  ,

  callbacks: {
    session: async ({ token, session }: { token: JWT, session: Session }) => {

      if (session?.user && token?.sub) {
        session.user.id = token.sub;
      }

      return session;
    }
  },
  secret: 'NEXTAUTH_SECRECT_v3',

  adapter: MongoDBAdapter(clientPromise),

}