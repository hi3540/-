import { GoogleGenAI } from "@google/genai";
import { UserProfile, RecommendationResult, SearchSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchRecommendations = async (
  profile: UserProfile,
  previousReport?: string
): Promise<RecommendationResult> => {
  const model = "gemini-2.5-flash";

  let taskDescription = `
    任務目標：
    請針對用戶的「健康需求」並考量其「已知健康問題」，推薦 3-5 種有高度科學實證支持的成分（包含維生素、礦物質、植物萃取物、特殊營養素等）。
  `;

  if (previousReport) {
    taskDescription = `
    任務目標（進階）：
    用戶希望能獲得「額外」的保健成分推薦。
    
    以下是用戶已經收到的推薦報告內容：
    """
    ${previousReport.substring(0, 5000)} ... (內容已省略)
    """

    請**忽略**上述報告中已經詳細介紹過的成分，**不要重複推薦**。
    請挖掘另外 3 種**不同**但同樣具有科學實證、能針對用戶健康需求的有效成分或原料。
    請省略「綜合分析」章節，直接進入「科學實證成分推薦」。
    `;
  }

  const prompt = `
    你是一位崇尚「實證醫學 (Evidence-Based Medicine)」的營養科學與保健食品專家。
    請根據以下用戶資料，聯網搜尋最新的科學文獻（PubMed, Web of Science, 權威醫學期刊等），推薦適合的保健食品、萃取物或原料成分。
    
    用戶資料：
    - 年齡: ${profile.age}
    - 性別: ${profile.gender}
    - 健康需求/目標: ${profile.healthNeeds || '無特別說明'}
    - 已知健康問題/病史: ${profile.knownHealthIssues || '無'}

    ${taskDescription}

    請以 Markdown 格式輸出報告，結構如下：

    ${previousReport ? '' : '### 1. 綜合分析\n簡短分析用戶的生理階段與需求重點。若「已知健康問題」與某些成分有交互作用風險，請在此處優先提醒。'}

    ### ${previousReport ? '額外' : '2.'} 科學實證成分推薦 (Scientific Recommendations)
    針對每一種推薦成分，請包含以下資訊：
    *   **成分名稱**：(包含英文學名)
    *   **推薦理由與機制**：解釋該成分如何幫助達成用戶需求。
    *   **科學實證**：**必須**引用具體的臨床研究或數據（例如：「根據 2024 年發表在《Nutrients》的研究指出...」）。
    *   **建議攝取與形式**：建議的劑量範圍、萃取比例或特定形式（如：應選擇非變性二型膠原蛋白、或特定標準化萃取物）。

    ### ${previousReport ? '補充' : '3.'} 使用建議與禁忌
    *   服用時間建議。
    *   **重要警語**：針對用戶的「已知健康問題」列出可能的副作用或藥物交互作用（Drug-Nutrient Interactions）。

    請保持語氣專業、客觀且值得信賴。請務必利用 Google Search 工具來確保引用的是真實存在的最新資訊。
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "無法產生建議，請稍後再試。";
    
    // Extract grounding chunks for sources
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: SearchSource[] = [];

    groundingChunks.forEach(chunk => {
      if (chunk.web) {
        sources.push({
          title: chunk.web.title || "未知來源",
          uri: chunk.web.uri || "#"
        });
      }
    });

    // Remove duplicates based on URI
    const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

    return {
      markdownText: text,
      sources: uniqueSources
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("分析過程中發生錯誤，請檢查網路連線或稍後再試。");
  }
};