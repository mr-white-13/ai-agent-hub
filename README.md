# AI Agent Hub

A marketplace for APIs, tools, and workflows that power AI agents.

## Features

- **API Directory**: Curated list of APIs for AI agents with descriptions, pricing, and documentation links
- **Category Filtering**: Browse APIs by category (CRM, Email, Payments, etc.)
- **Search Functionality**: Find specific APIs quickly
- **Featured APIs**: Highlighted popular/recommended APIs
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Ready for Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## API Data Structure

APIs are defined in `src/data/apis.ts` with the following structure:

```typescript
interface API {
  id: string;
  name: string;
  description: string;
  category: string;
  pricing: string;
  featured: boolean;
  url: string;
  tags: string[];
}
```

## Next Steps

1. **Add More APIs**: Expand the database in `src/data/apis.ts`
2. **Search/Filter Logic**: Implement actual filtering functionality
3. **User Authentication**: Add user accounts and saved APIs
4. **Workflow Templates**: Add pre-built workflow examples
5. **Premium Features**: Implement paid features
6. **Database**: Move from JSON to proper database (Supabase)
7. **Admin Panel**: Add content management interface

## Deployment

Ready to deploy to Vercel:

```bash
# Connect to GitHub repo
# Deploy via Vercel dashboard
```

## License

MIT