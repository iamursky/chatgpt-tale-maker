import { type NextRequest, NextResponse } from "next/server";

export type TSuggestionSubmitRequestBody = {
  text: string;
};

export type TSuggestionSubmitResponse = {
  status: "submitted";
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as TSuggestionSubmitRequestBody;

  if (!body.text) {
    return NextResponse.json(
      { error: "Text field is required" },
      { status: 400 }
    );
  }

  return NextResponse.json<TSuggestionSubmitResponse>({ status: "submitted" });
}
