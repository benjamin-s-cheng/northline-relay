import { DeskModule } from "./desk/desk.module";
import { Module } from "@nestjs/common";
import { IntentService } from "./intent/intent.service";
import { MessagesController } from "./messages/messages.controller";

@Module({
  imports: [DeskModule],
  controllers: [MessagesController],
  providers: [IntentService],
})
export class AppModule {}
