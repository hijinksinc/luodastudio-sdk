import { resources, type Resources } from "./generated/resources.js";
import { createTransport, type LuodaOptions } from "./transport.js";

export interface Luoda extends Resources {}

export class Luoda {
  constructor(options: LuodaOptions) {
    if (!options || typeof options.token !== "string" || options.token.trim() === "") {
      throw new TypeError("A luodastudio API token is required.");
    }
    const token = options.token.trim();
    if (/[^\x21-\x7e]/.test(token)) {
      throw new TypeError("The luodastudio API token has a space, a line break or another character a token can't have.");
    }
    Object.assign(this, resources(createTransport({ ...options, token })));
  }
}
