import { createOpenRouter } from "@openrouter/ai-sdk-provider";


const openRoute = createOpenRouter({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENAI_API_KEY,
})

export const model = openRoute.chat("qwen/qwen3-30b-a3b:free")