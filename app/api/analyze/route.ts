import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { content } = await req.json();

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_APIKEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API Key not configured" }, { status: 500 });
    }

    const google = createGoogleGenerativeAI({
      apiKey: apiKey,
      baseURL: 'https://generativelanguage.googleapis.com/v1beta',
    });

    const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";
    
    const { text } = await generateText({
      model: google(modelName),
      prompt: `
        다음은 사용자로부터 입력받은 일기 내용입니다:
        "${content}"

        이 일기의 감성을 분석해서 다음 5가지 감성 코드 중 가장 적절한 하나를 골라주세요:
        0: 행복/기쁨 (Happy)
        1: 슬픔/걱정 (Sad/Worried)
        2: 분노/짜증 (Angry)
        3: 놀람/당황 (Surprised)
        4: 피곤/평온 (Tired/Calm)

        응답은 반드시 아래와 같은 JSON 형식으로만 작성해주세요. 추가 설명은 필요 없습니다.
        {
          "sentimentIndex": 0,
          "diaryTitle": "일기의 핵심 내용을 담은 짧고 감각적인 제목 (10자 이내)",
          "analysisResult": "감성 분석 결과 텍스트 (다정하고 공감하는 어조로 2-3문장 작성)"
        }
      `,
    });

    // JSON 추출
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Invalid response from AI");
    }
    
    const analysis = JSON.parse(jsonMatch[0]);

    return NextResponse.json(analysis);
  } catch (error: any) {
    console.error("AI Analysis Error:", error);
    return NextResponse.json({ error: error.message || "Failed to analyze sentiment" }, { status: 500 });
  }
}
