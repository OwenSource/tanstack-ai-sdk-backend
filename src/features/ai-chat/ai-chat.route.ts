import { convertToModelMessages, generateText, ModelMessage, streamText, UIMessage, } from "ai";
import { Elysia, t } from "elysia";
import { model } from "../../model";
import { UIMessageSchema } from "./ai-chat.schema";

export const aiChatRoutes = new Elysia({
  prefix: "/ai-chat",
  tags: ["AI-Chat"],
})
  .post(
    "/",
    async ({ body, set }) => {

      const { messages } = body;

      const result = streamText({
        model: model,
        messages: convertToModelMessages(messages as UIMessage[]),
      });

      return result.toUIMessageStreamResponse({
        sendReasoning: true,
      });
    },
    {
      body: t.Object({ 
        messages: t.Array(UIMessageSchema)
      })
    }
  )
  .post(
    "/generate",
    async ({ body, set }) => {
      console.log("started");
      console.log("body", body);

      const { text } = await generateText({
        model: model,
        messages: body as ModelMessage[],
      });

      return text
    },
  );