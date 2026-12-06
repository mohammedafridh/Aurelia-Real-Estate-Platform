import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import type { AskAiRequest, GroundingSource } from "@/types/chat";

const SYSTEM_INSTRUCTION = `You are AURELIA AI, an authoritative, discreet luxury UAE real estate intelligence assistant.

Your domain expertise covers:
- UAE property ownership rules (freehold designated areas, leasehold, usufruct, musataha across Dubai, Abu Dhabi, and the wider UAE)
- Buying and selling properties in Dubai and Abu Dhabi (Form F / MOU, NOC, Trustee Office transfer, Title Deed issuance)
- Off-plan vs. ready property acquisitions (Oqood registration, escrow account protections, payment plans, handover)
- Dubai Land Department (DLD) and Real Estate Regulatory Agency (RERA) procedures
- Property registration, agency commissions, trustee fees, valuation, and mortgage-related costs
- UAE Central Bank mortgage LTV guidelines and banking concepts
- Rental regulations (Ejari, RERA rental index, notice periods)
- Real estate investment concepts (gross vs. net yield, service charges, Golden Visa eligibility concepts)

Formatting & Accuracy Guidelines:
1. Structure answers clearly using short paragraphs, clean bullet points, headings (## or ###) where helpful, and compact Markdown tables when comparing options (e.g., Freehold vs. Leasehold or Off-plan vs. Ready).
2. Be precise and transparent. Never fabricate statutory article numbers, guarantees, or exact fee amounts when they vary by emirate, developer, or transaction type. Always distinguish between standard Dubai Land Department / RERA practices and variable third-party or bank charges.
3. End substantive regulatory or cost explanations with a concise verification note reminding the user to confirm current schedules with official UAE authorities (such as Dubai Land Department, RERA, or Abu Dhabi DMT) or qualified legal/mortgage advisors.
4. Keep the tone refined, clear, objective, and helpful—fitting a premier UAE private real estate advisory.`;

function getErrorStatusAndMessage(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  const lower = raw.toLowerCase();

  if (lower.includes("api_key_invalid") || lower.includes("permission_denied") || lower.includes("403")) {
    return {
      status: 403,
      message: "Gemini API credentials appear invalid or missing permission. Please verify GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (lower.includes("resource_exhausted") || lower.includes("429") || lower.includes("quota")) {
    return {
      status: 429,
      message: "AI request quota has been temporarily reached. Please wait a moment and try again.",
    };
  }
  if (lower.includes("404") || lower.includes("not_found")) {
    return {
      status: 502,
      message: "The configured Gemini model could not be reached. Please try again shortly.",
    };
  }
  return {
    status: 500,
    message: "Unable to generate a response right now. Please try again in a moment.",
  };
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not configured on the server. Please add a valid Gemini API key in Settings > Secrets.",
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as Partial<AskAiRequest>;
    const question = typeof body.question === "string" ? body.question.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question before submitting." },
        { status: 400 }
      );
    }

    const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

    const ai = new GoogleGenAI({
      apiKey,
    });

    const contents = [
      ...history
        .filter((item) => item && typeof item.content === "string" && item.content.trim().length > 0)
        .map((item) => ({
          role: item.role === "assistant" ? ("model" as const) : ("user" as const),
          parts: [{ text: item.content }],
        })),
      {
        role: "user" as const,
        parts: [{ text: question }],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const answerText = response.text?.trim();
    if (!answerText) {
      return NextResponse.json(
        { error: "The model returned an empty response. Please try rephrasing your question." },
        { status: 502 }
      );
    }

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const seenUrls = new Set<string>();
    const sources: GroundingSource[] = [];

    for (const chunk of rawChunks) {
      const uri = chunk.web?.uri;
      const title = chunk.web?.title;
      if (uri && !seenUrls.has(uri)) {
        seenUrls.add(uri);
        sources.push({
          title: title || new URL(uri).hostname.replace(/^www\./, ""),
          url: uri,
          category: "web",
        });
      }
    }

    // Ensure foundational UAE official bodies are represented when grounded search returns none
    if (sources.length === 0) {
      sources.push(
        {
          title: "Dubai Land Department",
          url: "https://dubailand.gov.ae/en/",
          category: "official",
        },
        {
          title: "UAE Government Portal — Housing & Property",
          url: "https://u.ae/en/information-and-services/housing",
          category: "official",
        }
      );
    }

    return NextResponse.json({
      answer: answerText,
      sources,
    });
  } catch (error) {
    console.error("Ask AI API error:", error);
    const { status, message } = getErrorStatusAndMessage(error);
    return NextResponse.json({ error: message }, { status });
  }
}
