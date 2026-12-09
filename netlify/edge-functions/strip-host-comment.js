export default async (request, context) => {
  const res = await context.next();
  // review 42: pages that are not there are passed through untouched, so Netlify can serve /404.html
  // (rewriting that response returned a 502 instead of the page).
  if (!res.ok) return res;
  const type = res.headers.get("content-type") || "";
  if (!type.includes("text/html")) return res;
  const html = await res.text();
  const clean = html.replace(/<!--\s*This site is hosted on Netlify[\s\S]*?-->\s*/g, "");
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  return new Response(clean, { status: res.status, headers });
};
export const config = { path: "/*", excludedPath: ["/assets/*", "/yesterday/*", "/404.html"] };
