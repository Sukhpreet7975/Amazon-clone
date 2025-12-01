# Amazon Clone

A fully functional Amazon Clone built with the latest web technologies. This project replicates core e-commerce functionalities including user authentication, product browsing, shopping cart management, and secure payments.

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

- [Node.js](https://nodejs.org/) (Version 18.17.0 or higher recommended)
- [Git](https://git-scm.com/)
- A Stripe Account
- A Firebase Account
- Google Cloud Console Account (for OAuth)

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### 1. Clone the Repository

Open your terminal and run the following command:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```
Open http://localhost:3000 with your browser to see the result.

## 💳 Testing Payments

To test the checkout process, use Stripe's Test Cards.
Card Number: 4242 4242 4242 4242
Date: Any future date
CVC: Any 3 digits
