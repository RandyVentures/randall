const origin = 'https://randyventures.com';
const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store' };
const increment = `INSERT INTO beigebox_web_counts (day, source, event, count)
  VALUES (date('now'), ?, ?, 1)
  ON CONFLICT(day, source, event) DO UPDATE SET count = count + 1`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = /^\/(meta_paid|meta|other|qa)\/(view|hero|sticky)$/.exec(url.pathname);
    if (request.method !== 'POST' || !match || url.search ||
        request.headers.get('Origin') !== origin) {
      return new Response(null, { status: 400 });
    }
    if (request.body && !(await request.body.getReader().read()).done) {
      return new Response(null, { status: 400 });
    }
    const { success } = await env.WRITE_LIMIT.limit({ key: 'beigebox-web' });
    if (!success) return new Response(null, { status: 429, headers });
    await env.FUNNEL.prepare(increment).bind(match[1], match[2]).run();
    return new Response(null, { status: 204, headers });
  },
};
