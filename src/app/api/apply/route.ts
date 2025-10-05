import type { TSuggestionApproval } from "@/types";
import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

export type TSuggestionApplyRequestBody = {
  text: string;
  suggestionApprovals: TSuggestionApproval[];
};

export type TSuggestionApplyResponse = {
  text: string;
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as TSuggestionApplyRequestBody;

  if (!body.text) {
    return NextResponse.json(
      { error: "Text field is required" },
      { status: 400 }
    );
  }

  let text = body.text;

  body.suggestionApprovals.forEach((sa) => {
    if (sa.approved) text += ` ${sa.suggestion.proposed}`;
  });

  return NextResponse.json<TSuggestionApplyResponse>({ text });
}
