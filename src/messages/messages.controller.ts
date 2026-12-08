import { Body, Controller, Get, Post } from "@nestjs/common";
import { IntentService } from "../intent/intent.service";

@Controller()
export class MessagesController {
  constructor(private readonly intents: IntentService) {}

  @Get("health")
  health() {
    return { ok: true };
  }

  @Post("messages")
  message(@Body() body: { text?: string }) {
    return this.intents.handle(body?.text || "");
  }
}
