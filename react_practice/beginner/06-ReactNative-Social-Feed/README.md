# Module 5: Mobile Apps with React Native & Expo

Welcome to the final module of your core training! We're taking your React skills to a new platform: mobile. Here, you'll learn to build native iOS and Android apps using React Native and the Expo ecosystem.

## Learning Goals

- **React Native Fundamentals:** Understand the core differences between React for the web and React Native.
- **Core Components:** Learn to use fundamental React Native components like `<View>`, `<Text>`, `<FlatList>`, and `<Image>`.
- **Expo Go:** Learn how to use the Expo Go app on your physical device to test and preview your application in real-time.
- **Styling in JS:** Understand how to style components using JavaScript objects with the `StyleSheet` API.
- **Fetching Data:** Fetch data from a public API and display it in a list.

## Key Concepts

1.  **React Native vs. React DOM:** Instead of rendering to the browser's DOM (with `<div>`, `<p>`, etc.), React Native renders to native UI widgets on iOS and Android. This gives your app a truly native look and feel.

2.  **`<View>` Component:** The most fundamental component for building a UI. It's a container that supports layout with Flexbox, styling, and some touch handling. It's the equivalent of a `<div>`.

3.  **`<Text>` Component:** A component for displaying text. All text in a React Native app must be inside a `<Text>` component.

4.  **`<FlatList>` Component:** A high-performance component for rendering simple, flat lists. It's perfect for our social media feed.

5.  **`StyleSheet.create()`:** The standard way to create stylesheets in React Native. It provides performance optimizations and helps keep your styling organized.

## Project Setup and Execution

Expo makes starting a new project incredibly simple.

**Step 1: Install the Expo CLI**
This is a one-time command to install the Expo command-line tool globally on your system.

```bash
npm install -g expo-cli
```

**Step 2: Create the Expo Project**
This command will create a new React Native project.

```bash
# In directory: /home/opstree/rajeev/react_practice
expo init 06-ReactNative-Social-Feed
```
It will ask you to choose a template. Select the **blank** template.

**Step 3: Navigate into the Project Directory**

```bash
cd 06-ReactNative-Social-Feed
```

**Step 4: Run the Development Server**

```bash
npm start
```

This command will start the Metro bundler and display a QR code in your terminal. To run the app:
1.  Download the **Expo Go** app on your iOS or Android phone.
2.  Scan the QR code with your phone's camera.
3.  The app will open and run directly on your device!

## Next Steps

I will now create all the necessary source code files for this React Native social feed application.
