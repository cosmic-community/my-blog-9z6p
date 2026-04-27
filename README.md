# My Blog

![App Preview](https://imgix.cosmicjs.com/68fdd360-4253-11f1-a225-fdf93b703f11-autopilot-photo-1506126613408-eca07ce68773-1777306143621.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive blog and creative portfolio built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 📝 Beautiful blog post listings and individual post pages
- 👤 Author profiles with bios and profile photos
- 🏷️ Category-based content organization
- 🖼️ Optimized images via imgix
- ⚡ Server-side rendering with Next.js App Router
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS
- 🔒 TypeScript for type safety

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69ef89e4b0a81b2a1d942578&clone_repository=69ef8ab8b0a81b2a1d9425b0)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic SDK** - Headless CMS integration
- **imgix** - Image optimization

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the required content model

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up your environment variables (provided automatically)
4. Run the development server:
   ```bash
   bun run dev
   ```

## Cosmic SDK Examples

### Fetching all posts
```typescript
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a single post by slug
```typescript
const response = await cosmic.objects
  .findOne({ type: 'posts', slug })
  .depth(1)
```

### Fetching posts by category
```typescript
const response = await cosmic.objects
  .find({ type: 'posts', 'metadata.categories': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types:
- **Posts**: Blog articles with featured images, content, tags, author, and categories
- **Authors**: Writer profiles with name, bio, profile photo, and email
- **Categories**: Content organization with name and description

## Deployment Options

Deploy seamlessly to Vercel or Netlify. Make sure to set the environment variables in your hosting platform's dashboard.
<!-- README_END -->