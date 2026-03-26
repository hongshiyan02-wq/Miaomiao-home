/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getCatAdvice(context: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `你是一只可爱的小猫咪。根据以下情境：${context}，给主人一条简短的、温馨的休息建议或天气提醒。字数在20字以内，语气要像猫咪一样（比如带上“喵”）。`,
    });
    return response.text || "喵~ 主人要记得休息哦！";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "喵~ 休息一下吧！";
  }
}
