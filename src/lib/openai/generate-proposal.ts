import OpenAI from "openai";
import { z } from "zod";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const GeneratedProposalSchema = z.object({
  executiveSummary: z.string().min(1),
  scopeOfWork: z.string().min(1),
  deliverables: z.string().min(1),
  timeline: z.string().min(1),
  pricing: z.string().min(1),
  termsAndConditions: z.string().min(1),
});

export type GeneratedProposal = z.infer<typeof GeneratedProposalSchema>;

export type GenerateErrorCode =
  | "OPENAI_RATE_LIMIT"
  | "OPENAI_TIMEOUT"
  | "OPENAI_INVALID_RESPONSE"
  | "UNKNOWN_ERROR";

export class GenerateError extends Error {
  code: GenerateErrorCode;

  constructor(code: GenerateErrorCode, message: string) {
    super(message);
    this.code = code;
    this.name = "GenerateError";
  }
}

const SYSTEM_PROMPT = `You are a professional proposal writer. Generate a comprehensive Statement of Work (SOW) for a consulting or services engagement.

Write each section in professional, plain English. Be specific and actionable. Avoid generic filler. Use concrete details about deliverables, timelines, and pricing structures.

Return a JSON object with exactly these six keys:
- executiveSummary: 2-3 paragraphs summarizing the project, objectives, and value proposition.
- scopeOfWork: Detailed breakdown of what is included and excluded. Use bullet points.
- deliverables: List of specific deliverables with descriptions. Use bullet points.
- timeline: Project timeline with phases, milestones, and estimated durations.
- pricing: Pricing structure and payment terms.
- termsAndConditions: Standard terms including payment terms, revision policy, confidentiality, and termination.

Write 200-500 words per section.`;

export async function generateProposal(input: {
  title: string;
  clientName: string;
  clientCompany: string | null;
  clientEmail: string | null;
  projectDescription: string | null;
  clientDeliverables: string | null;
  clientTimeline: string | null;
  budget: string | null;
  notes: string | null;
}): Promise<GeneratedProposal> {
  const userPrompt = `Generate a Statement of Work with the following details:

Title: ${input.title}
Client Name: ${input.clientName}
Client Company: ${input.clientCompany ?? "N/A"}
Client Email: ${input.clientEmail ?? "N/A"}
Project Description: ${input.projectDescription ?? "N/A"}
Expected Deliverables: ${input.clientDeliverables ?? "N/A"}
Desired Timeline: ${input.clientTimeline ?? "N/A"}
Budget: ${input.budget ?? "N/A"}
Additional Notes: ${input.notes ?? "N/A"}

Tailor the SOW to the project description and client needs provided above. Use the timeline, deliverables, and budget information to make the generated sections specific and relevant.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "proposal",
          schema: {
            type: "object",
            properties: {
              executiveSummary: { type: "string" },
              scopeOfWork: { type: "string" },
              deliverables: { type: "string" },
              timeline: { type: "string" },
              pricing: { type: "string" },
              termsAndConditions: { type: "string" },
            },
            required: [
              "executiveSummary",
              "scopeOfWork",
              "deliverables",
              "timeline",
              "pricing",
              "termsAndConditions",
            ],
            additionalProperties: false,
          },
        },
      },
      max_tokens: 4000,
    });

    const raw = completion.choices[0]?.message?.content;

    if (!raw) {
      throw new GenerateError(
        "OPENAI_INVALID_RESPONSE",
        "Empty response from OpenAI",
      );
    }

    const parsed = JSON.parse(raw);
    const result = GeneratedProposalSchema.parse(parsed);

    return result;
  } catch (error) {
    if (error instanceof GenerateError) {
      throw error;
    }

    if (error instanceof z.ZodError) {
      throw new GenerateError(
        "OPENAI_INVALID_RESPONSE",
        "Response did not match expected schema",
      );
    }

    if (error instanceof OpenAI.APIError) {
      if (error.status === 429) {
        throw new GenerateError(
          "OPENAI_RATE_LIMIT",
          "Rate limit exceeded. Please try again.",
        );
      }
      throw new GenerateError("UNKNOWN_ERROR", error.message);
    }

    if (error instanceof Error && error.name === "TimeoutError") {
      throw new GenerateError(
        "OPENAI_TIMEOUT",
        "Request timed out. Please try again.",
      );
    }

    throw new GenerateError("UNKNOWN_ERROR", "An unexpected error occurred.");
  }
}
