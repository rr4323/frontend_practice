import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text', placeholder: 'admin' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // This is where you would lookup the user from a database
        // For this demo, we'll use hardcoded credentials
        if (
          credentials.username === 'admin' &&
          credentials.password === 'password'
        ) {
          // Any object returned will be saved in `user` property of the JWT
          return { id: 1, name: 'Admin User', email: 'admin@example.com' };
        } else {
          // If you return null, an error will be displayed to the user
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/admin/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
});
