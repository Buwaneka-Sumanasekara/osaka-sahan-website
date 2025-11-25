# Atomic Design React App

A React + TypeScript application following **Atomic Design** principles with **Shadcn UI** and **Tailwind CSS**.

## 🏗️ Folder Structure

```
src/
├── components/
│   ├── atoms/          # Basic building blocks (Button, Input, Label, etc.)
│   ├── molecules/      # Simple component groups (FormField, Card, etc.)
│   ├── organisms/      # Complex components (Header, Form, etc.)
│   ├── templates/      # Page-level layouts
│   └── pages/          # Complete pages with real content
├── utils/              # Utility functions and helpers
├── lib/                # Library configurations (utils.ts for cn())
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles with Tailwind directives
```

## 🎨 Atomic Design Pattern

### Atoms
The smallest, most basic components that can't be broken down further:
- `Button` - Reusable button with multiple variants
- `Input` - Form input fields
- `Label` - Text labels
- etc.

### Molecules
Simple groups of atoms functioning together:
- `FormField` - Label + Input combination
- `SearchBar` - Input + Button
- etc.

### Organisms
Complex components made of molecules and atoms:
- `Header` - Navigation with logo, menu, and actions
- `LoginForm` - Multiple form fields with validation
- etc.

### Templates
Page-level layouts without real content:
- `DashboardTemplate`
- `AuthTemplate`
- etc.

### Pages
Complete pages with real content:
- `HomePage`
- `LoginPage`
- etc.

## 🚀 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS v3** - Utility-first CSS
- **Shadcn UI** - Re-usable components built with Radix UI
- **Class Variance Authority (CVA)** - Component variants
- **Radix UI** - Headless UI primitives

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 📝 Adding New Components

### Example: Creating a new Atom

1. Create a folder in `src/components/atoms/[ComponentName]/`
2. Create the component file: `[ComponentName].tsx`
3. Create an index file: `index.ts` for exports
4. Use Shadcn UI patterns with CVA for variants

```typescript
// src/components/atoms/Badge/Badge.tsx
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}
```

## 🎯 Component Guidelines

1. **Keep atoms simple** - Single responsibility
2. **Use TypeScript** - Proper typing for all props
3. **Follow Shadcn patterns** - Use CVA for variants
4. **Use the `cn()` utility** - For merging Tailwind classes
5. **Export from index files** - Clean imports
6. **Document complex components** - Add JSDoc comments

## 🔧 Utility Functions

### `cn()` - Class Name Merger
Located in `src/lib/utils.ts`, this function merges Tailwind classes properly:

```typescript
import { cn } from "@/lib/utils"

<div className={cn("base-classes", conditionalClass && "conditional-classes")} />
```

## 📚 Resources

- [Atomic Design Methodology](https://bradfrost.com/blog/post/atomic-web-design/)
- [Shadcn UI Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Radix UI Documentation](https://www.radix-ui.com/)
