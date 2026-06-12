import { useQuery } from "@tanstack/react-query";
import { fetchSafe } from "@/lib/api";

/**
 * v3.1 Wallet Hook (Hardened v5.2)
 */
export function useWallet() {
  return useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      const result = await fetchSafe<{ balance: number }>("http://localhost:5000/wallet");
      if (!result.success) throw new Error(result.message);
      return result.data;
    },
  });
}
