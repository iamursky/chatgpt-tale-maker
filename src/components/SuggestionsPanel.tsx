"use client";

import type { TSuggestion, TSuggestionApproval } from "@/types";
import type { FC, KeyboardEvent } from "react";

import clsx from "clsx";
import { useCallback, useEffect, useState } from "react";

type TSuggestionsPanelProps = {
  isLoading: boolean;
  suggestions: TSuggestion[];
  suggestionApprovals: TSuggestionApproval[];
  onApprovalChange: (suggestionApprovals: TSuggestionApproval[]) => void;
};

export const SuggestionsPanel: FC<TSuggestionsPanelProps> = ({
  isLoading,
  suggestions,
  suggestionApprovals,
  onApprovalChange,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isFocused, setIsFocused] = useState<boolean>(false);

  useEffect(() => {
    if (!suggestions.length) {
      setActiveIndex(0);
      return;
    }

    setActiveIndex((index) => Math.min(index, suggestions.length - 1));
  }, [suggestions]);

  const handleApprovalChange = useCallback(
    (suggestionId: string, approved: boolean) => {
      const updatedSuggestionApprovals = suggestionApprovals.map((sa) =>
        sa.suggestion.id === suggestionId ? { ...sa, approved } : sa
      );

      onApprovalChange(updatedSuggestionApprovals);
    },
    [suggestionApprovals, onApprovalChange]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!suggestions.length) return;

      const { key } = event;

      if (key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((currentIndex) => {
          if (!suggestions.length) {
            return currentIndex;
          }

          const lastIndex = suggestions.length - 1;

          if (key === "ArrowDown") {
            return currentIndex >= lastIndex ? 0 : currentIndex + 1;
          }

          return currentIndex <= 0 ? lastIndex : currentIndex - 1;
        });
        return;
      }

      if (key === "Enter" || key === "Escape") {
        event.preventDefault();

        const suggestion = suggestions[activeIndex];
        if (!suggestion) return;

        const approved = key === "Enter";
        handleApprovalChange(suggestion.id, approved);
      }
    },
    [suggestions, activeIndex, handleApprovalChange]
  );

  const getIsOutlined = useCallback(
    (suggesstionId: string, approved: boolean) => {
      const suggestionApproval = suggestionApprovals.find(
        (sa) => sa.suggestion.id === suggesstionId
      );

      if (!suggestionApproval) return false;
      if (suggestionApproval.approved === null) return true;
      return suggestionApproval.approved !== approved;
    },
    [suggestionApprovals]
  );

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  if (isLoading) {
    return <span className="loading loading-spinner text-info" />;
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="flex flex-col gap-4 outline-0"
    >
      {suggestions.map((suggestion, index) => (
        <div
          key={suggestion.id}
          className={clsx("card card-border card-md shadow-sm w-full", {
            "bg-base-200": index === activeIndex && isFocused,
            "": index !== activeIndex || !isFocused,
          })}
        >
          <div className="card-body">
            <h2 className="card-title">{suggestion.proposed}</h2>
            <p>{suggestion.rationale}</p>

            <div className="flex gap-2">
              <button
                tabIndex={-1}
                onClick={() => handleApprovalChange(suggestion.id, true)}
                className={clsx("btn btn-success w-1/2", {
                  "btn-outline": getIsOutlined(suggestion.id, true),
                })}
              >
                Approve
              </button>
              <button
                tabIndex={-1}
                onClick={() => handleApprovalChange(suggestion.id, false)}
                className={clsx("btn btn-error w-1/2", {
                  "btn-outline": getIsOutlined(suggestion.id, false),
                })}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
