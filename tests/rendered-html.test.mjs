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
  assert.match(html, /General Manager/);
  assert.match(html, /Lucy FU/);
  assert.match(html, /\+8619819741283/);
  assert.match(html, /lucyfu451@gmail\.com/);
  assert.match(html, /Assistant/);
  assert.match(html, /Kevin LI/);
  assert.match(html, /\+8201039157350/);
  assert.match(html, /lkcfqy@gmail\.com/);
  assert.match(html, /wa\.me\/8619819741283/);
  assert.doesNotMatch(html, /href="https:\/\/wa\.me\/821039157350/);
  assert.match(
    html,
    /Please%20share%20your%20current%20catalogue%2C%20product%20specifications%2C%20MOQ%2C%20pricing%2C%20and%20delivery%20options/,
  );
  assert.doesNotMatch(
    html,
    /I%20am%20interested%20in%20FEITELI|discuss%20a%20FEITELI%20order|quotation%20for%20FEITELI%20free%20weights/,
  );
  assert.doesNotMatch(html, /WhatsApp Kevin|Send an RFQ|WhatsApp Lucy/i);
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
  assert.match(html, /wa\.me\/8619819741283/);
  assert.doesNotMatch(html, /href="https:\/\/wa\.me\/821039157350/);
  assert.match(
    html,
    /Please%20share%20your%20current%20catalogue%2C%20product%20specifications%2C%20MOQ%2C%20pricing%2C%20and%20delivery%20options/,
  );
  assert.match(html, /Tell Lucy what you need/);
  assert.match(html, /Chat with Lucy on WhatsApp/);
  assert.match(html, /CONTACT \/ WHATSAPP/);
  assert.doesNotMatch(
    html,
    /DIRECT CONTACT|FAST RFQ|Tell us what you need|A faster quote includes|<form\b|<input\b|<select\b|<textarea\b|TikTok|QR code|images\/contact/i,
  );
});

test("all rendered WhatsApp links point to Lucy", async () => {
  for (const pathname of ["/", "/products", "/oem", "/about", "/contact"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200);

    const html = await response.text();
    const numbers = [
      ...html.matchAll(/href="https:\/\/wa\.me\/(\d+)\?text=/g),
    ].map((match) => match[1]);

    assert.ok(numbers.length > 0, `${pathname} should include a WhatsApp link`);
    assert.deepEqual(
      [...new Set(numbers)],
      ["8619819741283"],
      `${pathname} should only link to Lucy's WhatsApp`,
    );
    assert.match(html, /Hello%20Lucy/);
  }
});

test("server-renders neutral custom artwork messaging", async () => {
  const oemResponse = await render("/oem");
  assert.equal(oemResponse.status, 200);

  const oemHtml = await oemResponse.text();
  assert.match(oemHtml, /CUSTOM ARTWORK/);
  assert.match(oemHtml, /Confirm the artwork before production/);
  assert.match(
    oemHtml,
    /Custom logos, colours and weight markings are available/,
  );
  assert.match(
    oemHtml,
    /Final artwork and specifications are confirmed before production/,
  );
  assert.doesNotMatch(
    oemHtml,
    /authorised|authorized|trademark|third-party brand|buyer-owned|BRAND RIGHTS/i,
  );

  const aboutResponse = await render("/about");
  assert.equal(aboutResponse.status, 200);
  const aboutHtml = await aboutResponse.text();
  assert.match(aboutHtml, /Customisation confirmation/);
  assert.doesNotMatch(aboutHtml, /authorised|authorized|buyer-owned/i);
});
