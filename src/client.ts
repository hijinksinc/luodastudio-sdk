import { resources, type Resources } from "./generated/resources.js";
import { createTransport, type LuodaOptions } from "./transport.js";

export interface Luoda extends Resources {}

export class Luoda {
  constructor(options: LuodaOptions) {
    if (!options || typeof options.token !== "string" || options.token.trim() === "") {
      throw new TypeError("A luodastudio API token is required.");
    }
    Object.assign(this, resources(createTransport(options)));
  }
}
