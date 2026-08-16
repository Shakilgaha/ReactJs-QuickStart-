import { useQuery, type QueryKey } from "@tanstack/react-query";
import type { AppQueryOptions, CombinedErrorResponse } from "../../Types";

export function useQueries<T>(queryKey: QueryKey, callback: () => Promise<T>, options?: AppQueryOptions<T>) {
  return useQuery<T, CombinedErrorResponse>({
    queryKey,
    queryFn: () => callback(),
    refetchOnWindowFocus: false,
    retry: 0,
    staleTime: 1000 * 60,
    ...options,
  });
}
