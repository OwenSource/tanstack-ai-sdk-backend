import { convertToModelMessages, generateText, streamText, UIMessage } from "ai";
import { Elysia, t } from "elysia";
import { model } from "../../model";

export const aiChatRoutes = new Elysia({
  prefix: "/ai-chat",
  tags: ["AI-Chat"],
})
  .post(
    "/",
    async ({ body, set }) => {
      console.log("started");
      console.log("body", body);

      const { messages } = body;

      const result = streamText({
        model: model,
        messages: convertToModelMessages(messages),
      });

      console.log(result.toUIMessageStream())
      return result.toUIMessageStreamResponse({
        sendReasoning: true,
      });
    },
    {
      body: t.Object({
        messages: t.Array(
          t.Object({
            id: t.String(),
            role: t.Union([
              t.Literal("user"),
              t.Literal("assistant"),
              t.Literal("system"),
            ]),
            parts: t.Array(
              t.Object({
                type: t.Literal('text'),
                text: t.String(),
                state: t.Optional(t.Union([
                  t.Literal('streaming'),
                  t.Literal('done')
                ]))
              })
            ),
          })
        ),
      })
    }
  )
  .post(
    "/generate",
    async ({ body, set }) => {
      console.log("started");
      console.log("body", body);

      // Set headers for streaming
      // set.headers["Content-Type"] = "text/plain; charset=utf-8";
      // set.headers["Cache-Control"] = "no-cache";
      // set.headers["Connection"] = "keep-alive";

      const { text } = await generateText({
        model: model,
        messages: body,
      });

      return text
    },
    {
      body: t.Array(
        t.Object({
          role: t.Union([
            t.Literal("user"),
            t.Literal("assistant"),
            t.Literal("system"),
          ]),
          content: t.String(),
        })
      ),
    }
  );