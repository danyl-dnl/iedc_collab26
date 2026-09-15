# IEDC Collab'26

A collaborative networking and project management platform built for the Innovation and Entrepreneurship Development Centre (IEDC).

## Overview

IEDC Collab'26 is a Next.js web application designed to connect students, facilitate project collaborations, and manage team join requests. It serves as a central hub for innovators to find teammates, showcase their skills, and build projects together within the campus ecosystem.

## Features

- **User Authentication**: Secure login and profile completion workflows.
- **Project Discovery**: Browse and discover ongoing projects looking for collaborators.
- **Join Requests**: A streamlined system to send, receive, and manage requests to join project teams.
- **Interactive UI**: Built with a responsive and modern interface using Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript/JavaScript

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/danyl-dnl/iedc_collab26.git
   cd iedc_collab26
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running Locally

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

- `app/`: Next.js App Router pages including authentication, home feed, and request management.
- `components/`: Reusable React UI components.
- `types/`: TypeScript type definitions.
