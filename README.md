# Amazon Clone

A modern, full-stack e-commerce application replicating Amazon's core functionality. Built with Next.js 15, TypeScript, Tailwind CSS, and integrated with Stripe for payments and Firebase for data management.

## 📋 Table of Contents

- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Environment Setup](#-environment-setup)
- [Running the Project](#-running-the-project)

## ✨ Features

- **Modern UI/UX**: Responsive design using Tailwind CSS and Shadcn UI.
- **Authentication**: Secure login via Google and GitHub using NextAuth v5.
- **Shopping Cart**: Real-time state management using Zustand.
- **Checkout Process**: Secure payment integration with Stripe.
- **Backend Integration**: Firebase for order data storage and management.
- **Animations**: Smooth transitions using Framer Motion.

## 🛠 Technologies Used

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **State Management**: Zustand
- **Authentication**: NextAuth.js (v5 Beta)
- **Database**: Firebase (Firestore)
- **Payments**: Stripe
- **Icons**: React Icons, Lucide React

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- Node.js (Version 18.17.0 or higher recommended)
- Git
- A Stripe Account
- A Firebase Account
- Google Cloud Console Account (for OAuth)

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### 1. Clone the Repository

Open your terminal and run the following command:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd amazon-clone-starter
```

### 2. Install Dependencies

Install the necessary packages using npm:

```bash
npm install
```

## 🔑 Environment Setup

This project requires several API keys to function. Inside file named `.env` in the root directory

### 📝 Steps to Get Your Keys

1. General Configuration

	- `NEXT_PUBLIC_NEXT_AUTH_URL`: Keep as `http://localhost:3000` for local development.
	- `AUTH_SECRET`: A random string used to encrypt tokens. Generate one in your terminal with `npx auth secret`, or use a long random string.

2. Google OAuth (`AUTH_GOOGLE_ID` & `AUTH_GOOGLE_SECRET`)

	- Go to the Google Cloud Console.
	- Create a new project.
	- Navigate to APIs & Services > Credentials.
	- Click Create Credentials > OAuth client ID and select Web application.
	- Under Authorized redirect URIs, add: `http://localhost:3000/api/auth/callback/google`.
	- Copy the Client ID and Client Secret into the `.env` file.

3. Stripe (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_KEY`)

	- Go to the Stripe Dashboard > Developers > API keys.
	- Copy the Publishable key to `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
	- Copy the Secret key to `STRIPE_SECRET_KEY`.

	For `STRIPE_WEBHOOK_KEY`:

	- Option A (Dev): Use the Stripe CLI to listen locally and forward events:

	  ```bash
	  stripe listen --forward-to localhost:3000/api/webhook
	  ```

	  The CLI will output a signing secret (starts with `whsec_`). Use that value for `STRIPE_WEBHOOK_KEY`.

	- Option B (Production): Create a webhook endpoint in the Stripe Dashboard pointing to your deployed URL and copy the signing secret.

4. Firebase (`FIREBASE_SERVICE_ACCOUNT_KEY`)

	- Go to the Firebase Console > Project Settings > Service accounts.
	- Click Generate new private key and download the JSON file.
	- Open the JSON file, remove newlines so it is a single line (keep `{` and `}`) and paste that single-line JSON into `FIREBASE_SERVICE_ACCOUNT_KEY`.

## 🏃‍♂️ Running the Project

Once your environment variables are set, start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser to see the result.

## 💳 Testing Payments

To test the checkout process, use Stripe's Test Cards:

- Card Number: `4242 4242 4242 4242`
- Date: Any future date
- CVC: Any 3 digits
