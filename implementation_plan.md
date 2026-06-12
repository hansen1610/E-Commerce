# Implementation Plan — Phase 13: Product-Grade Frontend (v3)

Upgrade the existing marketplace frontend to a production-grade application using TanStack Query for state management and a clean hook-based architecture.

## Proposed Changes

### 📦 Dependencies
- Install `@tanstack/react-query` and `@tanstack/react-query-devtools`.

### 🛠️ Core Library (lib/)
#### [NEW] [api.ts](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/lib/api.ts)
- Implement a standardized [apiFetch](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/lib/api.ts#3-29) wrapper for the backend at `http://localhost:5000`.
#### [NEW] [queryClient.ts](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/lib/queryClient.ts)
- Configure the global `QueryClient` with standard retry and refetch policies.

### ⚓ Custom Hooks (hooks/)
#### [NEW] [useOrder.ts](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/hooks/useOrder.ts)
- Encapsulate order fetching with auto-polling (2s interval).
#### [NEW] [usePayOrder.ts](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/hooks/usePayOrder.ts)
- Encapsulate the payment mutation logic.
#### [NEW] [useWallet.ts](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/hooks/useWallet.ts)
- Encapsulate wallet balance fetching.

### 🧩 UI Components (components/ui/)
#### [NEW] [Badge.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/components/ui/Badge.tsx)
- Status indicator with contextual coloring (PENDING, PROCESSING, COMPLETED).
#### [NEW] [Skeleton.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/components/ui/Skeleton.tsx)
- Loading state placeholder.

### 🏛️ Feature Components (components/)
#### [MODIFY] [OrderForm.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/components/OrderForm.tsx)
- Refactor to use the centralized [apiFetch](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/lib/api.ts#3-29) and `useRouter` for navigation.
#### [MODIFY] [OrderStatus.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/components/OrderStatus.tsx)
- Refactor to consume the `useOrder` hook.
#### [MODIFY] [WalletCard.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/components/WalletCard.tsx)
- Refactor to consume the `useWallet` hook.

### 🛣️ Application Routing (app/)
#### [MODIFY] [layout.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/app/layout.tsx)
- Wrap application in `QueryClientProvider`.
#### [MODIFY] [page.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/app/page.tsx)
- Update entry point to reflect the new feature structure.
#### [NEW] [order/[id]/page.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/app/order/[id]/page.tsx)
- Implement dedicated order detail and payment flow page.
#### [NEW] [wallet/page.tsx](file:///c:/Users/WIN10-MAC/.gemini/antigravity/scratch/E-Commerce/frontend/app/wallet/page.tsx)
- Implement dedicated wallet overview page.

## Verification Plan

### Automated Verification
- Verify that `npm run build` succeeds with the new TanStack Query integration.
- Use `curl` to ensure backend endpoints are still responsive.

### Manual Verification
- Use the browser tool to:
  1. Create a new order via the dashboard.
  2. Redirect to the order detail page.
  3. Initiate payment and observe the state transition to `PROCESSING` then `COMPLETED` (polling).
  4. Verify the wallet balance updates accordingly.
