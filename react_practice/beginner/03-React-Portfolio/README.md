# Module 2: Building a Portfolio with React & Tailwind CSS

Welcome to Module 2! We are now moving from traditional web development into the modern, component-based world of React. We will rebuild the portfolio, but this time using React for structure and interactivity, and Tailwind CSS for styling.

## Learning Goals

- **React Fundamentals:** Understand the core concepts of React, including JSX, components, props, and state.
- **Component-Based Architecture:** Learn to break down a UI into reusable components.
- **Modern Tooling:** Learn how to set up a React project using a build tool like Vite.
- **Utility-First CSS:** Master the basics of styling with Tailwind CSS.

## Key Concepts

1.  **Node.js & npm:** Modern web development relies on Node.js, a JavaScript runtime, and its package manager, npm (Node Package Manager). You will need these installed to create and run a React project.

2.  **Vite:** A lightning-fast build tool that sets up a ready-to-use development environment for React.

3.  **JSX (JavaScript XML):** A syntax extension for JavaScript that lets you write HTML-like code inside your JavaScript files. This is how you'll define what your React components look like.

4.  **Components:** Reusable, self-contained pieces of UI. For example, our portfolio will be broken down into `<Header>`, `<Hero>`, `<Projects>`, and `<Footer>` components.

5.  **Props (Properties):** A mechanism for passing data from a parent component to a child component.

## Project Setup and Execution

This project requires a few command-line steps to get started. When you are ready to practice, open your terminal and follow these instructions.

**Step 1: Create the React Project**
Navigate to the `react_practice` directory and run the command provided by Vite. This will create a new folder (`03-React-Portfolio`) with all the necessary starting files.

```bash
# Make sure you are in this directory: /home/opstree/rajeev/react_practice
npm create vite@latest 03-React-Portfolio -- --template react
```

**Step 2: Navigate into the Project Directory**

```bash
cd 03-React-Portfolio
```

**Step 3: Install Project Dependencies**
This command reads the `package.json` file (created by Vite) and downloads all the required libraries (like React itself).

```bash
npm install
```

**Step 4: Install Tailwind CSS**
These commands will install Tailwind CSS and generate its configuration files.

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Step 5: Run the Development Server**
This command starts a local development server. It will give you a URL (usually `http://localhost:5173`) that you can open in your browser to see the live application. The server will also automatically reload the page whenever you save a file.

```bash
npm run dev
```

## Next Steps

I will now proceed to create all the necessary configuration and source code files for this React and Tailwind CSS project, following the structure set up by Vite.
