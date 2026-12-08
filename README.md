# 🌿 Psychologists Marketplace

A web application that helps users find psychologists, explore their profiles, save specialists to favorites, and submit appointment requests.

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

---

## 📑 Navigation

| Section | Description |
|---|---|
| [📸 Screenshots](#-screenshots) | Application preview |
| [✨ Features](#-features) | Main functionality |
| [🛠 Technologies](#-technologies) | Tools and libraries |
| [🔥 Firebase](#-firebase-database) | Database structure |
| [🚀 Getting Started](#-getting-started) | Installation guide |
| [🎨 Design](#-design) | Figma design |
| [🌐 Deployment](#-deployment) | Live application |

---

## 📸 Screenshots

### 🏠 Home Page

![Home Page](./public/screenshots/home.png)

[⬆ Back to Navigation](#-navigation)

### 🧑‍⚕️ Psychologists Page

![Psychologists Page](./public/screenshots/psychologists.png)

[⬆ Back to Navigation](#-navigation)

### ❤️ Favorites Page

![Favorites Page](./public/screenshots/favorites.png)

[⬆ Back to Navigation](#-navigation)

### 📝 Appointment Form

![Appointment Form](./public/screenshots/appointment.png)

[⬆ Back to Navigation](#-navigation)

---

## ✨ Features

- **Authentication** — user registration, login, logout, and authentication state management using Firebase Authentication.
- **Psychologists Catalog** — browse psychologist profiles with detailed information.
- **Sorting** — sort psychologists alphabetically, by hourly price, and by rating.
- **Load More** — load psychologist cards in batches of three.
- **Favorites** — add and remove psychologists from favorites. Data is stored in Firebase Realtime Database and persists after page reloads.
- **Psychologist Details** — expand cards to view additional information and client reviews.
- **Appointment Requests** — submit appointment requests through a modal form with validation.
- **Form Validation** — React Hook Form and Yup.
- **Responsive Design** — layouts adapted for desktop, tablet, and mobile screens (320px–1440px).
- **Modal Windows** — close modal windows using the close button, backdrop click, or Escape key.
- **Notifications** — user feedback with React Hot Toast.

[⬆ Back to Navigation](#-navigation)

---

## 🛠 Technologies

| Technology | Purpose |
|---|---|
| ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white) | React framework |
| ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) | UI library |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) | Type safety |
| ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black) | Authentication and database |
| ![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white) | Server state management |
| ![Zustand](https://img.shields.io/badge/Zustand-443E38?style=flat-square&logo=react&logoColor=white) | Global state management |
| ![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=flat-square&logo=reacthookform&logoColor=white) | Form management |
| ![Yup](https://img.shields.io/badge/Yup-7768AE?style=flat-square) | Schema validation |
| ![CSS Modules](https://img.shields.io/badge/CSS_Modules-000000?style=flat-square&logo=cssmodules&logoColor=white) | Component styling |
| ![React Hot Toast](https://img.shields.io/badge/React_Hot_Toast-FF6B6B?style=flat-square) | Notifications |

---

## 🔥 Firebase Database

Firebase is used for authentication and data storage.

| Collection | Description |
|---|---|
| `psychologists` | Psychologist profiles |
| `favorites` | Favorite psychologist IDs associated with individual users |
| `appointments` | Submitted appointment requests |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/IrinaV1/psychology-marketplace.git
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

---

## 🎨 Design

- **Figma Design:** [View Design](https://www.figma.com/design/8kcc4JQiH3E4fnGku6t9tE/Petl%F0%9F%92%9Bve--Copy-?t=9poDMqdCApl31wrQ-0)
- **Technical Specification:** Psychologists Marketplace assignment.

---

## 🌐 Deployment

**Platform:** Vercel

**Live Demo:** [View Live Application](YOUR_DEPLOYED_URL)

---

[⬆ Back to Navigation](#-navigation)

<p align="center">
  Developed with ❤️ using Next.js, TypeScript, and Firebase.
</p>
