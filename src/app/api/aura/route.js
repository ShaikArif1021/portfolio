import { queryResumeRag } from "@/lib/resumeRag";

export async function POST(request) {
  try {
    const body = await request.json();
    const query = typeof body?.query === "string" ? body.query : "";
    const result = queryResumeRag(query);
    return Response.json(result);
  } catch {
    return Response.json(
      {
        answer:
          "Sorry, I couldn't process that request. Please ask about Naikoti Arif's skills, education, certifications, project, or contact details.",
        sources: ["Resume • Overview"],
        matched: false,
      },
      { status: 400 }
    );
  }
}
