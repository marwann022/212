import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "@/app/api/inquiry/route";
import { productsFor } from "@/data/localized-products";
import { getMediaKind } from "@/data/media-kind";
import { shareMetadata } from "@/data/share-metadata";
import { basePath, localPath, logicalKey } from "@/lib/locale";
import { resolveTabKeyAction } from "@/lib/carousel-state";
import { validateInquiryInput } from "@/lib/inquiry-validation";

test("locale routes preserve English URLs, anchors, queries and alternate metadata", () => {
  for (const path of ["/", "/products", "/about-us", "/contactus", ...productsFor("en").map(p => `/products/${p.slug}`)]) {
    const ar = localPath(path, "ar");
    assert.equal(basePath(ar), path);
    assert.equal(localPath(path, "en"), path);
    const { alternates } = shareMetadata("عنوان", "وصف", path, "ar");
    assert.equal(alternates?.canonical, ar);
    assert.deepEqual(alternates?.languages, { en: path, ar, "x-default": path });
  }
  assert.equal(basePath("/architecture"), "/architecture");
  assert.equal(localPath("/#process", "ar"), "/ar#process");
  assert.equal(localPath("/contactus?product=solar-energy#enquiry", "ar"), "/ar/contactus?product=solar-energy#enquiry");
});

test("Arabic product pages retain the same gallery, labels, facts and technical scope", () => {
  const english = productsFor("en");
  const arabic = productsFor("ar");
  assert.deepEqual(arabic.map(p => p.slug), english.map(p => p.slug));
  for (const [index, item] of arabic.entries()) {
    const original = english[index];
    assert.deepEqual(item.specGroups.map(g => g.items.length), original.specGroups.map(g => g.items.length));
    assert.equal(item.trends.length, original.trends.length);
    assert.equal(Boolean(item.decisiveFact), Boolean(original.decisiveFact));
    assert.deepEqual(item.images.map(i => i.src), original.images.map(i => i.src));
    assert.deepEqual(item.images.map(getMediaKind), original.images.map(getMediaKind));
    for (const text of [
      item.title, item.tabLabel, item.earlyUseCase, item.earlyActionLabel, item.briefPlaceholder,
      ...item.images.map(image => image.alt), ...item.specGroups.flatMap(g => g.items),
    ]) {
      assert.match(text, /\p{Script=Arabic}/u);
      assert.doesNotMatch(text, /[A-Za-z]{2,}/);
    }
  }
});

test("RTL maps left to next and right to previous without reversing Home or End", () => {
  for (const ar of [false, true]) {
    const select = (key: string) => resolveTabKeyAction(logicalKey(key, ar), 0, 5).nextIndex;
    assert.equal(select("ArrowLeft"), ar ? 1 : 4);
    assert.equal(select("ArrowRight"), ar ? 4 : 1);
    assert.equal(select("Home"), 0);
    assert.equal(select("End"), 4);
  }
});

function request(body: object, form = false) {
  return new Request("https://example.com/api/inquiry?lang=ar", {
    method: "POST",
    headers: {
      "content-type": form ? "application/x-www-form-urlencoded" : "application/json",
      host: "example.com",
      origin: "https://example.com",
    },
    body: form ? new URLSearchParams(Object.entries(body)) : JSON.stringify(body),
  });
}

test("Arabic field errors and form redirects stay in Arabic", async () => {
  const validation = validateInquiryInput({}, "ar");
  assert.equal(validation.ok, false);
  if (validation.ok) return;
  const response = await POST(request({}));
  assert.equal(response.status, 400);
  assert.deepEqual((await response.json()).fieldErrors, validation.fieldErrors);
  for (const message of Object.values(validation.fieldErrors)) assert.match(message, /\p{Script=Arabic}/u);
  const form = await POST(request({}, true));
  assert.equal(form.headers.get("location"), "https://example.com/ar/contactus?enquiry=error#enquiry");
});

test("Arabic acknowledgement uses RTL and contains no visitor input", async (t) => {
  const original = { ...process.env };
  const messages: { html: string; text: string }[] = [];
  const server = await import("next/server") as unknown as { afterCallbacks: (() => Promise<void>)[] };
  process.env.RESEND_API_KEY = "mock";
  process.env.RESEND_FROM_EMAIL = "test@example.com";
  process.env.FORM_INBOX = "inbox@example.com";
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    messages.push(JSON.parse(String(init.body)));
    return new Response("{}");
  });
  try {
    const response = await POST(request({
      name: "سارة", email: "sara@example.com", phone: "+٢٠١٢٣٤٥٦٧٨٩٠",
      description: "تفاصيل خاصة", submissionId: "11111111-2222-4333-8444-555555555555",
    }));
    assert.equal(response.status, 200);
    await server.afterCallbacks.pop()?.();
    assert.equal(messages.length, 2);
    assert.match(messages[1].html, /lang="ar" dir="rtl"/);
    assert.match(messages[1].text, /استلمنا استفسارك/);
    assert.doesNotMatch(messages[1].html, /سارة|تفاصيل خاصة|sara@example/);
  } finally {
    for (const key of ["RESEND_API_KEY", "RESEND_FROM_EMAIL", "FORM_INBOX"]) {
      if (original[key] === undefined) delete process.env[key];
      else process.env[key] = original[key];
    }
  }
});
