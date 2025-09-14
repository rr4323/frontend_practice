# Module 3: Advanced React - Movie Discovery App

Welcome to Module 3. We're now moving into building more complex, data-driven, multi-page applications. This project will teach you the skills needed to build a real-world Single Page Application (SPA).

## Learning Goals

- **Client-Side Routing:** Implement navigation between different pages (`/`, `/movie/:id`) using React Router DOM.
- **Global State Management:** Manage application-wide state, like search results and loading status, using Redux Toolkit.
- **Asynchronous Logic:** Fetch data from a real-world external API (The Movie Database - TMDB) using Redux Toolkit's async thunks.
- **Dynamic Pages:** Create dynamic routes to display detailed information for a specific movie.

## Key Concepts

1.  **React Router (`react-router-dom`):**
    -   `<BrowserRouter>`: A component that wraps your entire app to enable routing.
    -   `<Routes>` & `<Route>`: Components used to define which component should render for a specific URL path.
    -   `useParams()`: A hook to access URL parameters (like the movie ID in `/movie/:id`).
    -   `<Link>`: A component to create navigation links that don't trigger a full page refresh.

2.  **Redux Toolkit (`@reduxjs/toolkit`):**
    -   **Store:** A single, centralized object that holds the entire state of your application.
    -   **Slice:** A collection of Redux logic for a single feature. We will create a `moviesSlice` to handle all movie-related data and actions.
    -   **Reducer:** A pure function that takes the current state and an action, and returns the new state.
    -   **Action:** An object that describes what happened (e.g., 'movies/fetch/pending').
    -   `createSlice()`: A function that automatically generates reducers and actions for you.
    -   `createAsyncThunk`: A function for handling asynchronous API calls gracefully.

3.  **API Fetching:** We will use the popular `axios` library to make HTTP requests to the TMDB API.

## Project Setup and Execution

This project follows a similar setup to our last one, but with more dependencies.

**Step 1: Create the React Project (using Vite)**

```bash
# In directory: /home/opstree/rajeev/react_practice
npm create vite@latest 04-React-Movie-App -- --template react
```

**Step 2: Navigate into the Project Directory**

```bash
cd 04-React-Movie-App
```

**Step 3: Install All Dependencies**
This single command installs React, Tailwind CSS, React Router, Redux Toolkit, and Axios.

```bash
npm install react react-dom react-router-dom @reduxjs/toolkit react-redux axios
npm install -D tailwindcss postcss autoprefixer
```

**Step 4: Initialize Tailwind CSS**

```bash
npx tailwindcss init -p
```

**Step 5: Run the Development Server**

```bash
npm run dev
```

## API Key

This project requires a free API key from The Movie Database (TMDB). You will need to sign up at [https://www.themoviedb.org/signup](https://www.themoviedb.org/signup) and get your key from your account settings. I will create a placeholder file where this key should be stored.

## Next Steps

I will now create all the configuration and source code files for this advanced React application.
