export type TSuggestion = {
  id: string;
  original: string;
  proposed: string;
  rationale: string;
};

export type TSuggestionApproval = {
  suggestion: TSuggestion;
  approved: boolean | null;
};
