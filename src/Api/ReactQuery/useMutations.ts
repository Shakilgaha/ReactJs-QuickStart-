import { useMutation, useQueryClient, type InvalidateQueryFilters, type QueryKey, type UseMutationOptions } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../Store/hooks";
import { setSignOut } from "../../Store/Slices/AuthSlice";
import { HTTP_STATUS, ROUTES } from "../../Constants";
import { ShowNotification } from "../../Attribute/Notification/ToastNotification";
import { ErrorMessage } from "../../Attribute/Notification/ErrorMessage";
import type { CombinedErrorResponse } from "../../Types";

export function useMutations<TInput, TResponse>(
  mutationKey: QueryKey,
  callback: (input: TInput) => Promise<TResponse>,
  options?: UseMutationOptions<TResponse, CombinedErrorResponse, TInput>
) {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return useMutation<TResponse, CombinedErrorResponse, TInput>({
    mutationKey,
    mutationFn: callback,
    ...options,
    onSuccess: (data, variables, context, mutation) => {
      if (Array.isArray(mutationKey)) {
        for (let i = 1; i < mutationKey.length; i++) {
          queryClient.invalidateQueries({ queryKey: [mutationKey[i]] } as InvalidateQueryFilters);
        }
      }
      (options?.onSuccess as any)?.(data, variables, context, mutation);
    },
    onError: (error: CombinedErrorResponse, variables: TInput, context: unknown, mutation: any) => {
      if (error?.status === HTTP_STATUS.UNAUTHORIZED) {
        dispatch(setSignOut());
        navigate(ROUTES.AUTH.SIGNIN + `?returnUrl=${encodeURIComponent(window.location.pathname)}`, {
          replace: true,
        });
      } else {
        ShowNotification(ErrorMessage(error), "error");
      }
      (options?.onError as any)?.(error, variables, context, mutation);
    },
  });
}
