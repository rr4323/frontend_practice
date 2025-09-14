# Module 4: High-Performance Apps with Next.js

Welcome to Module 4! We are now graduating from client-side React applications to a full-stack, production-focused framework: Next.js. We will build our Movie App again, but this time leveraging the power of server-side rendering for better performance and SEO.

## Learning Goals

- **Understand the Next.js Framework:** Learn why and when to use a React framework.
- **File-Based Routing:** Master Next.js's intuitive routing system where pages are created by adding files to the `pages` directory.
- **Data Fetching Methods:** Learn the core data-fetching functions of Next.js:
    - `getStaticProps`: For fetching data at build time (Static Site Generation - SSG).
    - `getServerSideProps`: For fetching data on every request (Server-Side Rendering - SSR).
- **API Routes:** Learn how to build your own backend API endpoints directly within your Next.js application.

## Key Concepts

1.  **Server-Side Rendering (SSR):** The HTML for a page is generated on the server for each request. The user receives a fully rendered page, leading to a fast perceived load time.

2.  **Static Site Generation (SSG):** The HTML is generated at *build time*. This is incredibly fast and efficient, perfect for pages that don't change often (like a blog post or an e-commerce product page).

3.  **`pages` Directory:** This is the heart of a Next.js app. Any React component file you create in this directory automatically becomes a page (a route) in your application. For example, `pages/about.js` becomes the `/about` route.

4.  **`_app.js`:** A special file that acts as a wrapper for all your pages. It's the perfect place to put global styles, layouts, or state providers.

5.  **API Routes:** Any file you create inside the `pages/api` directory becomes a serverless API endpoint. This allows you to write secure, server-side logic without needing a separate backend.

## Project Setup and Execution

Next.js has its own official command-line tool for creating projects.

**Step 1: Create the Next.js Project**
This command will interactively ask you a few questions. For this project, the recommended answers are:
- Would you like to use TypeScript? **No**
- Would you like to use ESLint? **Yes**
- Would you like to use Tailwind CSS? **Yes**
- Would you like to use the `src/` directory? **Yes**
- Would you like to use the App Router? **No** (We are learning the classic Pages Router first)
- Would you like to customize the default import alias? **No**

```bash
# In directory: /home/opstree/rajeev/react_practice
npx create-next-app@latest 05-NextJS-Movie-App
```

**Step 2: Navigate into the Project Directory**

```bash
cd 05-NextJS-Movie-App
```

**Step 3: Run the Development Server**
(Dependencies are installed automatically by `create-next-app`)

```bash
npm run dev
```

## Next Steps

I will now create all the configuration and source code files for this Next.js application, following the structure created by `create-next-app`.
