# Blog CMS

A full-stack blog management system built with Next.js, TypeScript, MongoDB, and Tailwind CSS.

## Features

* Create, edit, and delete blog posts
* Dynamic blog pages with slug-based routing
* Admin dashboard for content management
* Markdown support for blog content
* Responsive design for desktop and mobile devices
* MongoDB integration with Mongoose
* REST API endpoints for blog operations
* SEO-friendly URL structure

## Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

### Backend

* Next.js API Routes
* MongoDB
* Mongoose

### Content

* React Markdown
* GitHub Flavored Markdown (GFM)

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
MONGODB_URI=your_mongodb_connection_string
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Project Structure

```text
app/
├── admin/
├── blog/
├── api/
├── components/
├── lib/
├── models/
└── utils/
```

## Future Improvements

* Authentication & Authorization
* Search functionality
* Pagination
* Image upload support
* Comments system
* Dark mode
* Advanced SEO optimization

## Author

Developed by Mehrshad
