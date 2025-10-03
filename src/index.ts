import { Elysia } from "elysia";
import { aiChatRoutes } from "./features/ai-chat/ai-chat.route";
import swagger from "@elysiajs/swagger";
import cors from "@elysiajs/cors";

const app = new Elysia()
  .use(
    cors()
  )
  .use(
    swagger({
      path: "/docs"
    })
  )
  .get("/", () => "Hello Elysia")
  .use(aiChatRoutes)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
