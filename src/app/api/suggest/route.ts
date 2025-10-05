import type { TSuggestion } from "@/types";
import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";
import OpenAI from "openai";

export type TSuggestionCreateRequestBody = {
  text: string;
};

export type TSuggestionCreateResponse = {
  suggestions: TSuggestion[];
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as TSuggestionCreateRequestBody;

  if (!body.text) {
    return NextResponse.json(
      { error: "Text field is required" },
      { status: 400 }
    );
  }

  const openAIClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const response = await openAIClient.responses.create({
    model: "gpt-5",
    input: `Here's a tale: "${body.text}". Suggest three one-sentence completions to the tale. Respond in JSON format with the following structure: { id: "<UNIQUE_ID>", proposed: "<SUGGESTED_CHANGE>", rationale: "<DESCRIPTION_OF_WHY_THE_CHANGE_WAS_MADE>" }`,
  });

  return NextResponse.json<TSuggestionCreateResponse>({
    suggestions: JSON.parse(response.output_text),
  });
}
