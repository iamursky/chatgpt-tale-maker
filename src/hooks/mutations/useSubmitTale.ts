import type {
  TSuggestionSubmitRequestBody,
  TSuggestionSubmitResponse,
} from "@/app/api/submit/route";

import { useMutation } from "@tanstack/react-query";

export function useSubmitTale() {
  return useMutation<
    TSuggestionSubmitResponse,
    Error,
    TSuggestionSubmitRequestBody
  >({
    mutationKey: ["SubmitTale"],
    mutationFn: async (body) => {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      return response.json();
    },
  });
}
