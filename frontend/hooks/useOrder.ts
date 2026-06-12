import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

/**
 * v3.1 Order Polling Hook
 */
export function useOrder(id: string) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: () => apiFetch(`/orders/${id}`),
    refetchInterval: (query) => {
      const status = query.state.data?.data?.status;
      // Stop polling if completed or cancelled
      return (status === 'completed' || status === 'cancelled') ? false : 2000;
    },
    enabled: !!id,
  });
}
