# @excelify/ui

The one UI template for AgencyOS and ClientsOS. Changing a component here changes both.

- **Style:** shadcn `base-nova`, primitives from `@base-ui/react` (not Radix).
- **Tokens:** `src/styles/theme.css` — the only copy of the colour, radius and sidebar tokens.
- **Source-only:** consumers compile the TSX themselves (`transpilePackages` in Next). There is no
  dist/ to go stale.

## Use

```ts
// next.config
transpilePackages: ['@excelify/ui']

// app/globals.css
@import "@excelify/ui/styles/theme.css";
```

```tsx
import { Button } from '@excelify/ui/button'
```

## Rules

1. Never copy a component out into an app. If an app needs a variant, add it here.
2. An app-local `components/ui/` directory is the fork this package exists to end.
