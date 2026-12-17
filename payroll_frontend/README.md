# Payroll Frontend

React + TypeScript + Ant Design frontend for the payroll system.

## Stack

- React 19 + TypeScript
- Vite
- Ant Design 6
- React Router
- Plain CSS with shared design tokens (no Tailwind at runtime)

## Commands

```bash
npm install
npm run dev      # start the Vite dev server
npm run build    # type-check and build for production
npm run lint     # run ESLint
npm run preview  # preview the production build
```

## Source structure

```text
src/
├── components/
│   ├── common/                 # Reusable presentation pieces
│   │   ├── AmountRow/          # Label + formatted amount row
│   │   ├── ComingSoon/         # Placeholder for unfinished modules
│   │   ├── DetailField/        # Label/value field
│   │   ├── DetailPanel/        # Bordered modal section
│   │   ├── MetricCard/         # Summary metric card
│   │   ├── PagePlaceholder/    # Standard shell for unfinished pages
│   │   └── StatusTag/          # Enrolled / not-enrolled pill
│   ├── layout/                 # App shell used by every page
│   │   ├── AppLayout/          # Sidebar + routed outlet + footer
│   │   ├── Footer/
│   │   ├── Header/             # Page header (title, description, actions)
│   │   ├── MainContent/        # Consistent content width and padding
│   │   └── Sidebar/            # Persistent primary navigation
│   └── users/                  # Users-page specific components
│       ├── AddUserModal/
│       ├── UserDetailModal/
│       ├── UsersSummary/
│       ├── UsersTable/
│       └── UsersToolbar/
├── config/                     # Route paths, page metadata, navigation
├── constants/                  # Payroll rules and select options
├── data/                       # Seed data (replace with API calls later)
├── hooks/                      # Domain hooks (useEmployees)
├── interfaces/                 # Shared TypeScript interfaces
├── pages/                      # Route-level pages
├── routes/                     # Route definitions
├── styles/
│   └── global.css              # Root stylesheet: tokens, base, shared form layout
├── theme/
│   └── antdTheme.ts            # Ant Design theme tokens
├── types/                      # Primitive type aliases
├── utils/                      # Currency, payroll calculations, formatting
├── App.tsx
└── main.tsx
```

## Adding a new page

1. Add the path to `src/config/routes.ts`.
2. Add title/description to `src/config/pages.ts`.
3. Add the menu item (with icon) to `src/config/navigation.tsx`.
4. Create `src/pages/<PageName>/index.tsx`.
5. Register the route in `src/routes/AppRoutes.tsx` inside the `AppLayout` route.
6. Reuse `Header`, `MainContent`, and the common components so styling stays consistent.

Until a module is implemented, render `PagePlaceholder` to get the shared page shell for free.

## Styling

- `src/styles/global.css` is the root stylesheet. It defines the design tokens
  (`--color-*`, fonts, radii, spacing) and shared layout/form helpers.
- Ant Design tokens live in `src/theme/antdTheme.ts`.
- Component-specific CSS files sit next to their components.
- Repeated UI patterns are extracted into the `components/common` folder rather
  than duplicated across pages.

## Data

`src/data/employees.mock.ts` contains the seed employee records used by the
Users page. `src/hooks/useEmployees.ts` owns search, pagination inputs, metrics,
and CRUD operations. Swap the seed data for API calls when the backend
endpoints are available.
