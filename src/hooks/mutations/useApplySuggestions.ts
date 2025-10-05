import type {
  TSuggestionApplyRequestBody,
  TSuggestionApplyResponse,
} from "@/app/api/apply/route";

import { useMutation } from "@tanstack/react-query";

export function useApplySuggestions() {
  return useMutation<
    TSuggestionApplyResponse,
    Error,
    TSuggestionApplyRequestBody
  >({
    mutationKey: ["ApplySuggestions"],
    mutationFn: async (body) => {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      return response.json();
    },
  });
}
