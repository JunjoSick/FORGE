/**
 * coi-serviceworker — enables SharedArrayBuffer on GitHub Pages
 * Required for FFmpeg.wasm to function in browsers without COOP/COEP headers
 */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

async function handleFetch(request) {
  if (request.cache === "only-if-cached" && request.mode !== "same-origin") {
    return fetch(request).catch(() => new Response("", { status: 504 }));
  }

  let response;
  try {
    response = await fetch(request);
  } catch (e) {
    return new Response("Network error", { status: 503 });
  }

  if (response.status === 0 || response.type === "opaque") return response;

  const newHeaders = new Headers(response.headers);
  newHeaders.set("Cross-Origin-Embedder-Policy", "credentialless");
  newHeaders.set("Cross-Origin-Opener-Policy", "same-origin");
  newHeaders.set("Cross-Origin-Resource-Policy", "cross-origin");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}

self.addEventListener("fetch", (event) => {
  event.respondWith(handleFetch(event.request));
});
