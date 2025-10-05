import type {
  TSuggestionCreateRequestBody,
  TSuggestionCreateResponse,
} from "@/app/api/suggest/route";

import { useMutation } from "@tanstack/react-query";

export function useCreateSuggestions() {
  return useMutation<
    TSuggestionCreateResponse,
    Error,
    TSuggestionCreateRequestBody
  >({
    mutationKey: ["CreateSuggestions"],
    mutationFn: async (data) => {
      const response = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      return response.json();
    },
  });
}
