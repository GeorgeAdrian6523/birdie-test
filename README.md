# Technical Interview - Frontend Developer Assignment

This is a Next.js application for a technical interview. Your task is to implement a performant API connection system for the insights functionality.

## Current State

✅ **Working Mock Implementation**: The frontend currently uses mock data and displays insights correctly  
🔧 **Your Task**: Replace mock data with real API connections and implement proper data fetching

## System Requirements

- Node.js 18.18 or later

## Tech Stack

- **Next.js 15.3.2** with App Router and Turbopack
- **React 19.0.0** 
- **TypeScript** 
- **Tailwind CSS 4** for styling
- **Lucide React** for icons

## Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open in browser:**
Navigate to [http://localhost:3000/insights](http://localhost:3000/insights)

## Assignment Overview

### What's Already Implemented

✅ **UI Components**: Complete insights interface with cards, modals, and interactions  
✅ **Mock Data**: Functional frontend with placeholder data  
✅ **API Routes**: Placeholder endpoints ready for implementation  
✅ **TypeScript Types**: Complete type definitions  
✅ **Clean Build**: No errors or warnings

### Your Tasks

1. **Implement Data Fetching Library**
   - Choose and install a data fetching solution (TanStack Query, SWR, etc.)

2. **Connect Services to API**
   - Update `src/services/insights.service.ts` to make real HTTP calls
   - Replace mock data functions with fetch/axios calls to the API routes

3. **Implement API Endpoints**
   - Complete the TODO placeholders in `src/app/api/insight/**/route.ts`
   - Connect to a database or external API of your choice
   - Return properly formatted responses

4. **Performance Optimization**
   - Implement caching strategies
   - Optimize data fetching patterns
   - Consider pagination and infinite scroll

## API Structure

The following endpoints are available for implementation:

- `GET /api/insight/data-group` - List data groups
- `GET /api/insight/fact-sheet` - Get fact sheets  
- `GET /api/insight/fact-sheet-value` - Get fact sheet values
- `POST /api/insight/fact-sheet-value` - Create values
- `PUT /api/insight/fact-sheet-value` - Update values
- `DELETE /api/insight/fact-sheet-value` - Delete values

Docs are available at:
http://n484a0c8oog4kogwwccc880w.91.99.109.140.sslip.io:3000/docs#/ 

See the route files for detailed parameter specifications.

Good luck! 🚀
