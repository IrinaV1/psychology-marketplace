# Psychologists Marketplace

A web application that helps users find psychologists, explore their profiles, add specialists to favorites, and submit appointment requests.

## Features

- **Authentication** — user registration, login, logout, and authentication state management using Firebase Authentication.
- **Psychologists Catalog** — browse psychologist profiles with detailed information.
- **Sorting** — sort psychologists alphabetically, by hourly price, and by rating in ascending or descending order.
- **Load More** — load psychologist cards in batches of three.
- **Favorites** — add and remove psychologists from favorites. Favorites are stored in Firebase Realtime Database and persist after page reloads.
- **Psychologist Details** — expand cards to view additional information and client reviews.
- **Appointment Requests** — submit appointment requests through a modal form with validation.
- **Form Validation** — validate forms using React Hook Form and Yup.
- **Responsive Design** — layouts adapted for desktop, tablet, and mobile screens (320px–1440px).
- **Modal Windows** — close modal windows using the close button, backdrop click, or Escape key.

## Pages

- **Home** — landing page introducing the application and providing navigation to the psychologists catalog.
### Home Page
![Home Page](./public/screenshots/home.png)

- **Psychologists** — catalog of psychologists with sorting and pagination.
### Psychologists Page
![Psychologists Page](./public/screenshots/psychologists.png)


- **Favorites** — private page displaying psychologists saved by the authenticated user
### Favorites Page
![Favorites Page](./public/screenshots/favorites.png)

### Appointment Form
![Appointment Form](./public/screenshots/appointment.png)
## Technologies

- Next.js
- React
- TypeScript
- Firebase Authentication
- Firebase Realtime Database
- TanStack Query
- Zustand
- React Hook Form
- Yup
- CSS Modules
- React Hot Toast

## Firebase

Firebase is used for authentication and data storage.

The Realtime Database contains:
- `psychologists` — psychologist profiles.
- `favorites` — favorite psychologist IDs associated with individual users.
- `appointments` — submitted appointment requests.

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_DATABASE_URL=your_database_url
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build the project

```bash
npm run build
```

## Design

- **Figma Design:** YOUR_FIGMA_LINK
- **Technical Specification:** Psychologists Marketplace assignment.

## Deployment

The application is deployed on Vercel.

**Live Demo:** YOUR_DEPLOYED_URL

---

Developed as a web development project using Next.js, TypeScript, and Firebase.
