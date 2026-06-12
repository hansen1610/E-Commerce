import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

/**
 * v3.1 Payment Mutation Hook
 */
export function usePayOrder(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => apiFetch(`/orders/${id}/pay`, { method: "POST" }),
    onSuccess: () => {
      // Invalidate both order and wallet to ensure fresh data
      queryClient.invalidateQueries({ queryKey: ["order", id] });
      queryClient.invalidateQueries({ queryKey: ["wallet"] });
    },
  });
}
