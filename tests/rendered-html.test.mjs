import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the FEITELI homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /FEITELI/);
  assert.match(html, /Built for the/);
  assert.match(html, /free-weight floor/i);
  assert.match(html, /Request a quotation/);
  assert.match(html, /Commercial Free Weights &amp; Gym Accessories/);
  assert.match(html, /Kevin LI/);
  assert.match(html, /lkcfqy@gmail\.com/);
  assert.match(html, /wa\.me\/821039157350/);
  assert.doesNotMatch(html, /Lucy Fu|WhatsApp Lucy/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
  assert.doesNotMatch(
    html,
    /Technogym|Precor|Life Fitness|Hammer Strength|Les Mills|Captain America/i,
  );
});

test("server-renders the product range", async () => {
  const response = await render("/products");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Rubber Dumbbell/);
  assert.match(html, /Captain America TPU Dumbbell/);
  assert.match(html, /Technogym Barbell Plate/);
  assert.match(html, /Les Mills Barbell Set/);
  assert.match(html, /Indoor Bike/);
  assert.match(html, /Factory catalogue note/);
  assert.match(html, /<strong>67<\/strong>/);
  assert.match(html, /current products/);
  assert.equal((html.match(/Request this product/g) ?? []).length, 67);
});

test("server-renders a single WhatsApp contact call to action", async () => {
  const response = await render("/contact");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Kevin LI/);
  assert.match(html, /\+8201039157350/);
  assert.match(html, /lkcfqy@gmail\.com/);
  assert.match(html, /wa\.me\/821039157350/);
  assert.match(html, /Chat with Kevin on WhatsApp/);
  assert.match(html, /CONTACT \/ WHATSAPP/);
  assert.doesNotMatch(
    html,
    /DIRECT CONTACT|FAST RFQ|Tell us what you need|A faster quote includes|<form\b|<input\b|<select\b|<textarea\b|Lucy|TikTok|QR code|images\/contact/i,
  );
});
