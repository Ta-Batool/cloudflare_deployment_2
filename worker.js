import html from "./index.html";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const id = env.MyDatabase.idFromName("main");
    const obj = env.MyDatabase.get(id);

    if (url.pathname === "/") {
      return new Response(html, {
        headers: { "content-type": "text/html;charset=UTF-8" },
      });
    }

    return obj.fetch(request);
  },
};

export class MyDatabase {
  constructor(state, env) {
    this.storage = state.storage;
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/add") {
      const { name, email } = await request.json();

      if (!name || !email) {
        return new Response("Name and email are required", { status: 400 });
      }

      await this.storage.put(name, { name, email });

      return new Response("Added successfully", {
        headers: { "content-type": "text/plain" },
      });
    }

    if (url.pathname === "/list") {
      const entries = await this.storage.list();

      return new Response(JSON.stringify([...entries.values()]), {
        headers: { "content-type": "application/json" },
      });
    }

    return new Response("Not found", { status: 404 });
  }
}