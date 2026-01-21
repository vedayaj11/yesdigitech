# Cursor Rules - Quick Reference Guide

A quick reference for developers using cursor rules in this React + TypeScript project.

## File Locations

| Level | Location | Purpose |
|-------|----------|---------|
| **Repository** | `.cursorrules` | Project-wide standards for all code |
| **Components** | `src/components/.cursorrules` | Component-specific guidelines |
| **Services** | `src/services/.cursorrules` | API service layer guidelines |
| **Hooks** | `src/hooks/.cursorrules` | Custom React hooks guidelines |
| **Pages** | `src/pages/.cursorrules` | Page component guidelines |
| **Types** | `src/types/.cursorrules` | TypeScript type definition guidelines |
| **Documentation** | `docs/CURSOR_RULES.md` | Complete documentation |

## Quick Reference by Task

### Creating a New Component

1. Check `src/components/.cursorrules`
2. Follow naming: PascalCase (e.g., `Header.tsx`)
3. Use TypeScript interfaces for props
4. Place in appropriate folder
5. Use Tailwind CSS for styling

### Creating a New Service

1. Check `src/services/.cursorrules` (if created)
2. Follow naming: camelCase with `Service` suffix (e.g., `apiService.ts`)
3. Define explicit TypeScript types for requests/responses
4. Use async/await pattern
5. Implement proper error handling
6. Export from service file

### Creating a New Hook

1. Check `src/hooks/.cursorrules` (if created)
2. Follow naming: camelCase with `use` prefix (e.g., `useToggle.ts`)
3. Follow Rules of Hooks (top level, no conditionals)
4. Return object or tuple consistently
5. Include all dependencies in dependency arrays
6. Handle loading and error states

### Creating a New Page

1. Check `src/pages/.cursorrules`
2. Follow naming: PascalCase matching route (e.g., `HomePage.tsx`)
3. Use Layout component for consistent structure
4. Handle loading and error states
5. Use semantic HTML

### Defining Types

1. Check `src/types/.cursorrules`
2. Use `interface` for object shapes
3. Use `type` for unions, intersections, aliases
4. Group related types in same file
5. Export types used across modules
6. Use descriptive PascalCase names

## Common Patterns

### Import Order
```typescript
// 1. React imports
import React, { useState } from "react";

// 2. Third-party imports
import { useNavigate } from "react-router-dom";

// 3. Internal imports (relative paths)
import { Button } from "../components/Button";
import { fetchData } from "../services/apiService";
import type { Data } from "../types";
```

### Component Structure
```typescript
interface ComponentProps {
  // Props
}

export const Component: React.FC<ComponentProps> = ({ prop }) => {
  // Hooks
  // Effects
  // Handlers
  // Render
};
```

### Service Function
```typescript
export interface Request {
  // Request type
}

export interface Response {
  // Response type
}

export const serviceFunction = async (
  params: Request
): Promise<Response> => {
  try {
    // Implementation
  } catch (error) {
    // Error handling
    throw error;
  }
};
```

### Custom Hook
```typescript
export const useCustomHook = (): {
  value: string;
  isLoading: boolean;
  handleAction: () => void;
} => {
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const handleAction = useCallback(() => {
    // Logic
  }, []);
  
  return { value, isLoading, handleAction };
};
```

## Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `Header.tsx` |
| Services | camelCase + Service | `apiService.ts` |
| Hooks | camelCase + use prefix | `useToggle.ts` |
| Types/Interfaces | PascalCase | `User`, `Product` |
| Utilities | camelCase | `utils.ts` |
| Pages | PascalCase | `HomePage.tsx` |
| Contexts | PascalCase + Context | `AuthContext.tsx` |

## Key Rules to Remember

### TypeScript
- ✅ Use explicit types for function parameters and returns
- ✅ Avoid `any` - use `unknown` if needed
- ✅ Use `interface` for object shapes
- ✅ Use `type` for unions/intersections

### React
- ✅ Use functional components only
- ✅ Follow Rules of Hooks (top level, no conditionals)
- ✅ Handle loading and error states
- ✅ Use `useMemo` and `useCallback` appropriately

### Styling
- ✅ Use Tailwind CSS utility classes
- ✅ Mobile-first responsive design
- ✅ Semantic HTML for accessibility

### Services
- ✅ All API calls in service files
- ✅ Explicit TypeScript types
- ✅ Proper error handling
- ✅ Use environment variables for URLs

### Accessibility
- ✅ Semantic HTML elements
- ✅ ARIA labels where needed
- ✅ Keyboard navigation support
- ✅ Proper focus management

## Before Committing

- [ ] TypeScript compiles without errors
- [ ] All tests pass (if tests are set up)
- [ ] Code follows cursor rules
- [ ] No `any` types (unless necessary)
- [ ] Proper error handling
- [ ] Loading states handled
- [ ] Accessibility checked

## When in Doubt

1. Check the relevant `.cursorrules` file for your task
2. Look at similar existing code in the repository
3. Review recent PRs for examples
4. Ask team leads for clarification
5. Refer to `docs/CURSOR_RULES.md` for detailed guidelines

## Resources

- **Repository Rules**: `.cursorrules` (root)
- **Full Documentation**: `docs/CURSOR_RULES.md`
- **Project README**: `README.md`

