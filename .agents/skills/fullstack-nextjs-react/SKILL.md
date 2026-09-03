---
name: fullstack-nextjs-react
description: "Best practices and engineering patterns for Next.js 15 (App Router), React 19, TypeScript, Server & Client Components, Server Actions, API routes, data fetching, Prisma ORM, and Zod validation. Use this skill when building, refactoring, or reviewing Next.js/React full-stack web applications."
---

# Fullstack Next.js & React Engineering Skill

Comprehensive guidelines for building resilient, performant, and type-safe web applications using Next.js 15 (App Router), React 19, TypeScript, Prisma ORM, and modern ecosystem tools.

## Core Architecture Principles

### 1. Server Components vs Client Components
- **Default to Server Components (RSC)**: Keep data fetching, secret handling (database queries, external API keys, Prisma calls) inside Server Components (`async` components without `'use client'`).
- **Use `'use client'` only at leaves**:
  - Interactive event handlers (`onClick`, `onChange`, `onSubmit`)
  - State and lifecycle hooks (`useState`, `useEffect`, `useReducer`, `useRef`)
  - Browser-only APIs (`window`, `localStorage`, `navigator`)
  - Client animation hooks (Framer Motion motion components)
- **Composition Pattern**:
  Pass Server Components as `children` or render props into Client Component wrappers (e.g., `<ClientModal>{serverContent}</ClientModal>`) to prevent converting entire subtrees into client bundles.

### 2. Data Fetching & Mutations
- **Prisma & Database Access**:
  - Use a singleton pattern for `PrismaClient` in development to prevent exhausting connection pools:
    ```typescript
    import { PrismaClient } from '@prisma/client';
    const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };
    export const prisma = globalForPrisma.prisma ?? new PrismaClient();
    if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
    ```
  - Always handle query exceptions and wrap database mutations in transactions when multiple models are updated.
- **Server Actions**:
  - Define Server Actions with `'use server'` in dedicated action files (`app/actions/*.ts`).
  - Validate all inputs using **Zod** schemas before executing database logic:
    ```typescript
    'use server';
    import { z } from 'zod';
    import { prisma } from '@/lib/prisma';
    import { revalidatePath } from 'next/cache';

    const FormSchema = z.object({
      title: z.string().min(3).max(100),
      description: z.string().optional(),
    });

    export async function createItem(formData: FormData) {
      const parsed = FormSchema.safeParse(Object.fromEntries(formData));
      if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten().fieldErrors };
      }
      await prisma.item.create({ data: parsed.data });
      revalidatePath('/items');
      return { success: true };
    }
    ```
  - Return structured result objects `{ success: boolean, data?: T, error?: string }` instead of throwing raw unhandled exceptions.

### 3. Route Handlers (`app/api/*/route.ts`)
- Use standard `NextResponse.json(...)`.
- Include appropriate HTTP status codes (200, 201, 400, 401, 403, 404, 500).
- Guard protected endpoints using session/auth verification (`next-auth` or custom middleware).

### 4. Hydration & State Best Practices
- **Prevent Hydration Mismatch**:
  - Avoid rendering random values (`Math.random()`), dates with local timezone differences, or `window` values on initial server render.
  - For client-only rendering, use a mounting check:
    ```typescript
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return <SkeletonFallback />;
    ```
- **Form State**:
  - Use React 19 `useActionState` (or `useFormState` in React 18) for progressive enhancement forms with pending indicators (`useFormStatus`).

### 5. Error Boundaries & Loading States
- Implement `error.tsx` at route segments with reset mechanisms:
  ```typescript
  'use client';
  export default function ErrorBoundary({ error, reset }: { error: Error; reset: () => void }) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <h2 className="text-xl font-bold text-destructive">Terjadi Kesalahan</h2>
        <p className="text-muted-foreground">{error.message}</p>
        <button onClick={() => reset()} className="btn-primary">Coba Lagi</button>
      </div>
    );
  }
  ```
- Implement `loading.tsx` with clean skeleton layouts reflecting the final content geometry.

### 6. Testing Strategy
- Unit & Component tests with **Vitest** + React Testing Library.
- E2E tests with **Playwright** for critical user flows (auth, CRUD, checkout).
