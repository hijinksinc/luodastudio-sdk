import { runChecks } from "./checks.mjs";

export default {
  async fetch() {
    try {
      const passed = await runChecks();
      return Response.json({ ok: true, passed });
    } catch (error) {
      return Response.json({ ok: false, error: String(error?.stack ?? error) }, { status: 500 });
    }
  },
};
