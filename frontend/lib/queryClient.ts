import { QueryClient } from "@tanstack/react-query";

/**
 * v3.1 Global Query Client Configuration
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5000,
    },
  },
});
