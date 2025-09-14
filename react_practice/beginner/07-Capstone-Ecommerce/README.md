# Capstone Project: Enterprise E-Commerce Platform - "ShopNext"

Welcome to your capstone project! This is where all your training comes together. We will build a complete, feature-rich e-commerce application using Next.js, simulating a real-world enterprise development environment.

## Project Goals

- **Synthesize Knowledge:** Apply skills from all previous modules (React, Next.js, Redux, Tailwind CSS) in a single, large-scale project.
- **Build a Full-Stack Application:** Create both a public-facing storefront and a private admin dashboard.
- **Implement Complex Features:** Tackle core e-commerce functionalities like product catalogs, shopping carts, and user authentication.
- **Focus on Best Practices:** Emphasize code organization, scalability, and performance (leveraging SSR/SSG).

## Core Features

### 1. Public Storefront (Server-Rendered)
- **Homepage:** Featuring new arrivals and featured products.
- **Product Listing Page:** A grid of all products with filtering and sorting capabilities.
- **Product Detail Page:** A statically generated page for each product with detailed information.
- **Shopping Cart:** A client-side feature to add/remove/update product quantities.
- **Mock Checkout:** A simple, multi-step form simulating the checkout process.

### 2. Admin Dashboard (Client-Rendered)
- **Secure Login:** A separate login for administrators.
- **Product Management:** A dashboard to Create, Read, Update, and Delete (CRUD) products.
- **(Future) Order & User Management:** Stubs for managing orders and users.

### 3. Backend & Data
- **API Routes:** All backend logic will be handled by Next.js API routes.
- **Mock Database:** Product and user data will be stored in local JSON files to simulate a database, making the project self-contained.
- **Mock Authentication:** A simple token-based authentication system.

## Tech Stack

- **Framework:** Next.js
- **Styling:** Tailwind CSS
- **State Management:** Redux Toolkit
- **Data Fetching:** Axios

## Project Setup and Execution

**Step 1: Create the Next.js Project**
Use the same interactive setup as our last Next.js project.

```bash
# In directory: /home/opstree/rajeev/react_practice
npx create-next-app@latest 07-Capstone-Ecommerce
```
- TypeScript? **No**
- ESLint? **Yes**
- Tailwind CSS? **Yes**
- `src/` directory? **Yes**
- App Router? **No** (We will continue with the Pages Router)
- Customize import alias? **No**

**Step 2: Install Additional Dependencies**
Navigate into the new directory and install Redux Toolkit and Axios.

```bash
cd 07-Capstone-Ecommerce
npm install @reduxjs/toolkit react-redux axios
```

**Step 3: Run the Development Server**

```bash
npm run dev
```

## Next Steps

I will now begin creating the full project structure, including configuration files, folder structure for Redux, mock data, and the core UI layout components.
