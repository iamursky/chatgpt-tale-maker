"use client";

import type { TSuggestion, TSuggestionApproval } from "@/types";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { SuggestionsPanel } from "@/components/SuggestionsPanel";
import { TaleEditor } from "@/components/TaleEditor";
import { useApplySuggestions } from "@/hooks/mutations/useApplySuggestions";
import { useCreateSuggestions } from "@/hooks/mutations/useCreateSuggestions";
import { useSubmitTale } from "@/hooks/mutations/useSubmitTale";

export default function EditorPage() {
  const router = useRouter();

  const createSuggestions = useCreateSuggestions();
  const applySuggestions = useApplySuggestions();
  const submitTale = useSubmitTale();

  const [tale, setTale] = useState<string>("");
  const [suggestionRound, setSuggestionRound] = useState<number>(0);
  const [suggestions, setSuggestions] = useState<TSuggestion[]>([]);
  const [suggestionApprovals, setSuggestionApprovals] = useState<
    TSuggestionApproval[]
  >([]);

  const isTaleEmpty = tale.trim().length === 0;

  const sugesstionApprovalsInvalid =
    suggestionApprovals.length === 0 ||
    suggestionApprovals.some((sa) => sa.approved === null);

  useEffect(() => {
    // Clear submitted tale on page load
    localStorage.removeItem("submittedTale");
  }, []);

  const handleClickGetAISuggestions = useCallback(async () => {
    const response = await createSuggestions.mutateAsync({
      text: tale,
    });

    setSuggestions(response.suggestions);
    setSuggestionApprovals(
      response.suggestions.map((s) => ({
        suggestion: s,
        approved: null,
      }))
    );
  }, [tale, createSuggestions]);

  const handleClickApplySuggestions = useCallback(async () => {
    const response = await applySuggestions.mutateAsync({
      text: tale,
      suggestionApprovals,
    });

    setSuggestionRound((round) => round + 1);
    setTale(response.text);
    setSuggestions([]);
    setSuggestionApprovals([]);
  }, [applySuggestions, suggestionApprovals, tale]);

  const handleClickSubmit = useCallback(async () => {
    await submitTale.mutateAsync({ text: tale });
    localStorage.setItem("submittedTale", tale);
    router.push("/submitted");
  }, [submitTale, tale, router]);

  return (
    <div className="container mx-auto h-dvh flex gap-8 p-10">
      <div className="flex-1">
        <TaleEditor
          value={tale}
          readOnly={applySuggestions.isPending}
          onChange={setTale}
        />
      </div>
      <div className="flex-1 flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <button
            disabled={isTaleEmpty || createSuggestions.isPending}
            onClick={handleClickGetAISuggestions}
            className="btn btn-info"
          >
            Get AI Suggestions
          </button>
          <button
            disabled={sugesstionApprovalsInvalid || applySuggestions.isPending}
            onClick={handleClickApplySuggestions}
            className="btn btn-success"
          >
            Apply Suggestions
          </button>
          <button
            disabled={suggestionRound === 0 || applySuggestions.isPending}
            onClick={handleClickSubmit}
            className="btn btn-primary"
          >
            Submit
          </button>
        </div>
        <SuggestionsPanel
          suggestions={suggestions}
          suggestionApprovals={suggestionApprovals}
          onApprovalChange={setSuggestionApprovals}
          isLoading={createSuggestions.isPending}
        />
      </div>
    </div>
  );
}
