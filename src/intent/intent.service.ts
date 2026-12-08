import { Injectable } from "@nestjs/common";
import { relay } from "./intent";

@Injectable()
export class IntentService {
  handle(text: string) {
    return relay(text);
  }
}
