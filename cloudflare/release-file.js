// Streams a file from its GitHub Release at our own address, never redirected: the app's updater refuses redirects.
// The app zip and the Windows installer are over Cloudflare's 25 MiB limit for static files, so the Release is where
// they are kept. Also answers a browser that picks an interrupted download back up (Range), and tells the caller
// when a whole download has gone out (onFinished).

// One plain range ("bytes=100-", "bytes=0-99", "bytes=-500"). Anything else, several ranges included, gets the whole
// file, which the HTTP rules allow.
const ONE_RANGE = /^bytes=(\d+-\d*|-\d+)$/;

/** Does If-Range name the very file we have? A weak ETag never matches (RFC 9110). */
function sameFile(ifRange, headers) {
  const v = ifRange.trim();
  return v.startsWith('"') ? v === headers.get("ETag") : v === headers.get("Last-Modified");
}

/** True when this answer runs to the file's last byte: a whole file, or the rest of an interrupted one. */
export function reachesEnd(status, contentRange) {
  if (status === 200) return true;
  const m = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(contentRange || "");
  return status === 206 && !!m && +m[2] === +m[3] - 1;
}

/**
 * GET or HEAD of `src` (a Release asset) as our own file of `type`. `onFinished`, if given, runs once the file's last
 * byte has been sent; a download that is given up never runs it. Without it the body is passed straight through.
 */
export async function releaseFile(request, ctx, src, type, onFinished = null) {
  const ask = (range) => fetch(src, {
    method: request.method, redirect: "follow", headers: range ? { Range: range } : {},
    cf: { cacheEverything: true, cacheTtl: 86400 },
  });
  const wanted = request.headers.get("Range") || "";
  const range = request.method === "GET" && ONE_RANGE.test(wanted) ? wanted : "";
  let r = await ask(range);
  const ifRange = request.headers.get("If-Range");
  // The part they already have is from another file: send this one from the start.
  if (r.status === 206 && ifRange && !sameFile(ifRange, r.headers)) {
    if (r.body) await r.body.cancel();
    r = await ask("");
  }
  if (range && r.status === 416) {
    const h = new Headers({ "Cache-Control": "no-store", "Accept-Ranges": "bytes" });
    if (r.headers.get("Content-Range")) h.set("Content-Range", r.headers.get("Content-Range"));
    return new Response(null, { status: 416, headers: h });
  }
  if (r.status !== 200 && !(range && r.status === 206)) return new Response("Not found", { status: 404 });

  const h = new Headers({
    "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=3600", "X-Robots-Tag": "noindex",
  });
  for (const k of ["Content-Length", "Content-Range", "ETag", "Last-Modified"]) {
    if (r.headers.get(k)) h.set(k, r.headers.get(k));
  }
  let body = request.method === "HEAD" ? null : r.body;
  const len = +(r.headers.get("Content-Length") || 0);
  if (body && len && onFinished && reachesEnd(r.status, r.headers.get("Content-Range"))) {
    // Cloudflare's own pipe: the bytes never pass through our code. It ends when the last one is taken, and fails
    // when the visitor gives up.
    const { readable, writable } = new FixedLengthStream(len);
    ctx.waitUntil(body.pipeTo(writable).then(onFinished, () => {}));
    body = readable;
  }
  return new Response(body, { status: r.status, headers: h });
}
