export default {
  async fetch(req) {
    const url = new URL(req.url);
    const target = url.searchParams.get("url");
    if (!target || !target.startsWith("https://lrchub.coreone.work/")) {
      return new Response("bad request", { status: 400 });
    }
    const res = await fetch(target, { headers: { Accept: "application/json" } });
    const headers = new Headers(res.headers);
    headers.set("Access-Control-Allow-Origin", "*");
    return new Response(res.body, { status: res.status, headers });
  }
};
