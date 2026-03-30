# Multi-Step Registration Form

A React-based multi-step registration form built with Next.js, React-Hook-Form, and Zustand. This project demonstrates centralized state management, client-side validation, and smooth UI transitions.

## Features

- **Multi-Step Flow**: 4-step registration process (Personal Info, Address, Credentials, Confirmation).
- **Zustand State Management**: Centralized store for form data with persistence across steps using `localStorage`.
- **Form Validation**: Comprehensive validation using `react-hook-form` (required fields, email format, password matching).
- **Smooth Animations**: Framer Motion for step transitions.
- **Premium Design**: Dark-themed glassmorphism UI with responsive layout.

## Tech Stack

- **Next.js**: React framework for the core application.
- **Zustand**: Type-safe state management.
- **React-Hook-Form**: Efficient form handling and validation.
- **Framer Motion**: Animation library.
- **Lucide React**: Icon pack.
- **CSS Modules/Vanilla CSS**: Custom premium styling.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run the Development Server**:
   ```bash
   npm run dev
   ```

3. **Open the Application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app`: Next.js App Router for layout and main page.
- `src/components`: Form step components and progress bar.
- `src/store`: Zustand store for managing global form state.
- `src/types`: TypeScript interfaces for form data.

## Validation Rules

- **Full Name**: Required.
- **Email**: Required, must be a valid email format.
- **Zip Code**: Required, must be numeric.
- **Password**: Minimum 8 characters.
- **Confirm Password**: Must match the Password field.
