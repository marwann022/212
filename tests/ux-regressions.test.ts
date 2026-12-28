import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  isSmartHomeProduct,
  isValidEmail,
  isValidPhone,
  normalizeDigits,
  normalizePhone,
  validateInquiryInput,
} from "@/lib/inquiry-validation";
import {
  HISTORY_ENTRY_KEY,
  buildHistoryStateWithEntryId,
  buildSyncedProductUrl,
  parseSavedCarouselState,
  resolveCarouselIndex,
  resolveTabKeyAction,
} from "@/lib/carousel-state";
import { sectors } from "@/data/site-content";
import { POST } from "@/app/api/inquiry/route";

const VALID_UUID = "11111111-2222-4333-8444-555555555555";
const LOCAL_HOST = "localhost:3000";
const LOCAL_ORIGIN = `http://${LOCAL_HOST}`;

function makeJsonRequest(body: Record<string, unknown>, overrides: { origin?: string; host?: string } = {}) {
  const host = overrides.host ?? LOCAL_HOST;
  const origin = overrides.origin ?? `http://${host}`;
  return new Request(`${origin}/api/inquiry`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host,
      origin,
    },
    body: JSON.stringify(body),
  });
}

function makeFormRequest(fields: Record<string, string>) {
  const params = new URLSearchParams(fields);
  return new Request(`${LOCAL_ORIGIN}/api/inquiry`, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      host: LOCAL_HOST,
      origin: LOCAL_ORIGIN,
    },
    body: params.toString(),
  });
}

test("normalizeDigits converts Arabic-Indic and Persian digits to ASCII", () => {
  assert.equal(normalizeDigits("+٢٠ ١٢٠ ٠٩٢ ٥٥٥٢"), "+20 120 092 5552");
  assert.equal(normalizeDigits("+۲۰ ۱۲۰ ۰۹۲ ۵۵۵۲"), "+20 120 092 5552");
  assert.equal(normalizePhone("  +٢٠ (٢) ٢٢٦١-١٠١٨  "), "+20 (2) 2261-1018");
});

test("isValidPhone accepts international/Arabic/Persian phone numbers and rejects letters-only or too-short values", () => {
  assert.equal(isValidPhone("+20 120 092 5552"), true);
  assert.equal(isValidPhone("+٢٠ ١٢٠ ٠٩٢ ٥٥٥٢"), true);
  assert.equal(isValidPhone("+۲۰-۱۲۰-۰۹۲-۵۵۵۲"), true);
  assert.equal(isValidPhone("(02) 2261-1018"), true);
  assert.equal(isValidPhone("call me please"), false);
  assert.equal(isValidPhone("12345"), false);
  assert.equal(isValidPhone("20+1200925552"), false);
  assert.equal(isValidPhone("abc1234567"), false);
});

test("validateInquiryInput enforces required name, phone, email, description and optional company/product", () => {
  const invalid = validateInquiryInput({
    name: "",
    phone: "not a phone",
    email: "invalid-email",
    description: "",
  });
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.ok(invalid.fieldErrors.name);
    assert.ok(invalid.fieldErrors.phone);
    assert.ok(invalid.fieldErrors.email);
    assert.ok(invalid.fieldErrors.description);
    assert.equal(invalid.fieldErrors.company, undefined);
  }

  const valid = validateInquiryInput({
    name: "Marwan",
    phone: "+٢٠ ١٢٠ ٠٩٢ ٥٥٥٢",
    email: "buyer@example.com",
    description: "Interested in regional distribution.",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.phone, "+20 120 092 5552");
    assert.equal(valid.data.company, "");
  }
  assert.equal(isValidEmail("buyer@example.com"), true);
  assert.equal(isSmartHomeProduct("smart-home-device"), true);
  assert.equal(isSmartHomeProduct("solar-energy"), false);
});

test("POST /api/inquiry rejects invalid phone/email with per-field errors and mocked Resend is never called", async () => {
  let fetchCalled = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    fetchCalled = true;
    return new Response(JSON.stringify({ id: "mock" }), { status: 200 });
  }) as typeof fetch;

  try {
    const res = await POST(
      makeJsonRequest({
        name: "Buyer",
        phone: "letters only",
        email: "bad-email",
        description: "Test enquiry",
        submissionId: VALID_UUID,
      }),
    );
    assert.equal(res.status, 400);
    const json = await res.json();
    assert.ok(json.fieldErrors?.phone);
    assert.ok(json.fieldErrors?.email);
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("POST /api/inquiry sends normalized Arabic phone and Smart Home pending status to mocked Resend", async () => {
  const sentBodies: Record<string, unknown>[] = [];
  const originalFetch = globalThis.fetch;
  const prevKey = process.env.RESEND_API_KEY;
  const prevFrom = process.env.RESEND_FROM_EMAIL;
  process.env.RESEND_API_KEY = "re_test_mock_key";
  process.env.RESEND_FROM_EMAIL = "no-reply@example.com";

  globalThis.fetch = (async (_url, init) => {
    sentBodies.push(JSON.parse(String(init?.body ?? "{}")));
    return new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
  }) as typeof fetch;

  try {
    const res = await POST(
      makeJsonRequest({
        name: "Nadia",
        phone: "+٢٠ ١٢٠ ٠٩٢ ٥٥٥٢",
        email: "nadia@example.com",
        product: "smart-home-device",
        description: "Please notify me when launch opens.",
        submissionId: VALID_UUID,
      }),
    );
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.ok, true);
    assert.equal(sentBodies.length, 1);
    assert.match(String(sentBodies[0].subject), /pending launch/i);
    assert.match(String(sentBodies[0].text), /\+20 120 092 5552/);
    assert.match(String(sentBodies[0].text), /Pending launch \(interest registration\)/);
  } finally {
    globalThis.fetch = originalFetch;
    if (prevKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = prevKey;
    if (prevFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
    else process.env.RESEND_FROM_EMAIL = prevFrom;
  }
});

test("POST /api/inquiry handles no-JS form-urlencoded POST with 303 redirect and zero PII in Location URL", async () => {
  const originalFetch = globalThis.fetch;
  const prevKey = process.env.RESEND_API_KEY;
  const prevFrom = process.env.RESEND_FROM_EMAIL;
  process.env.RESEND_API_KEY = "re_test_mock_key";
  process.env.RESEND_FROM_EMAIL = "no-reply@example.com";

  globalThis.fetch = (async () => new Response(JSON.stringify({ id: "mock-id" }), { status: 200 })) as typeof fetch;

  try {
    const res = await POST(
      makeFormRequest({
        name: "Secret Name",
        phone: "+20 120 092 5552",
        email: "secret@example.com",
        description: "Confidential brief",
      }),
    );
    assert.equal(res.status, 303);
    const location = res.headers.get("location") || "";
    assert.equal(location, `${LOCAL_ORIGIN}/contactus?enquiry=sent#enquiry`);
    assert.equal(location.includes("secret@example.com"), false);
    assert.equal(location.includes("Secret"), false);
    assert.equal(location.includes("Confidential"), false);
  } finally {
    globalThis.fetch = originalFetch;
    if (prevKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = prevKey;
    if (prevFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
    else process.env.RESEND_FROM_EMAIL = prevFrom;
  }
});

test("Source-level regression checks for Hero CTA stability, ProductCarousel active counter & button semantics, Navbar two-level Escape, and Pillars anchor", () => {
  const root = path.resolve(import.meta.dirname, "..");

  const hero = fs.readFileSync(path.join(root, "src/components/sections/Hero.tsx"), "utf8");
  assert.equal(hero.includes('<div className="hero-copy-block" key={activeSlide.id}>'), false);
  assert.match(hero, /visibilitychange/);
  assert.match(hero, /IntersectionObserver/);
  assert.match(hero, /onPointerCancel/);

  const carousel = fs.readFileSync(path.join(root, "src/components/pages/ProductCarousel.tsx"), "utf8");
  assert.equal(carousel.includes("<span>01 / 05</span>"), false);
  assert.match(carousel, /0\{active \+ 1\} <span>\/ 0\{products\.length\}<\/span>/);
  assert.equal(carousel.includes("780"), false);
  assert.match(carousel, /onPointerCancel/);

  const navbar = fs.readFileSync(path.join(root, "src/components/layout/Navbar.tsx"), "utf8");
  assert.match(navbar, /mobileProductsBtn\.current\?\.focus\(\)/);
  assert.match(navbar, /desktopProductsBtn\.current\?\.focus\(\)/);
  assert.match(navbar, /node\.inert = true/);

  const pillars = fs.readFileSync(path.join(root, "src/components/sections/Pillars.tsx"), "utf8");
  assert.match(pillars, /href="\/contactus#enquiry"/);

  const whoWeHelp = fs.readFileSync(path.join(root, "src/components/sections/WhoWeHelp.tsx"), "utf8");
  assert.equal(whoWeHelp.includes("212°F leadership in a working session"), false);
});

test("Better-Experience UX pass: Hero product path, visible mobile description, and autoplay toggle", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const hero = fs.readFileSync(path.join(root, "src/components/sections/Hero.tsx"), "utf8");
  const globalsCss = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");

  assert.match(hero, /href="\/products"/);
  assert.match(hero, /Explore products/);
  assert.match(hero, /hero-autoplay-toggle/);
  assert.match(hero, /aria-pressed=\{isManuallyPaused\}/);
  assert.equal(globalsCss.includes(".hero-footnote { display: none; }"), false);
  assert.match(globalsCss, /\.hero-footnote \{ display: block;/);
});

test("Better-Experience UX pass: Products carousel selector, drag, single counter, and Back restoration", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const carousel = fs.readFileSync(path.join(root, "src/components/pages/ProductCarousel.tsx"), "utf8");
  const carouselCss = fs.readFileSync(path.join(root, "src/components/pages/product-carousel.css"), "utf8");
  const siteContent = fs.readFileSync(path.join(root, "src/data/site-content.ts"), "utf8");

  for (const label of ["Automation", "Energy", "Steel", "Smart Home", "Marine"]) {
    assert.ok(siteContent.includes(`tabLabel: "${label}"`), `Missing tabLabel ${label}`);
  }
  assert.match(carousel, /212-products-carousel-state/);
  assert.match(carousel, /sessionStorage/);
  assert.match(carousel, /--drag-x/);
  assert.match(carousel, /View product/);
  assert.match(carouselCss, /touch-action:\s*pan-y/);
});

test("Better-Experience UX pass: Product detail early CTA, Solar groups, clean copy, and gallery edge-nav hiding", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const contentPages = fs.readFileSync(path.join(root, "src/components/pages/ContentPages.tsx"), "utf8");
  const siteContent = fs.readFileSync(path.join(root, "src/data/site-content.ts"), "utf8");
  const edgeNav = fs.readFileSync(path.join(root, "src/components/pages/ProductEdgeNav.tsx"), "utf8");
  const disclosure = fs.readFileSync(path.join(root, "src/components/pages/ProductDetailDisclosure.tsx"), "utf8");

  assert.equal(siteContent.includes("The original offer describes"), false);
  assert.equal(siteContent.includes("The original opportunity targets"), false);
  assert.match(siteContent, /Off-grid systems range from 8 to 50 kW/);
  for (const group of ["Generation", "Distribution", "Charging"]) {
    assert.ok(siteContent.includes(`label: "${group}"`), `Missing Solar specGroup ${group}`);
  }
  assert.match(contentPages, /`\/contactus\?product=\$\{sector\.slug\}#enquiry`/);
  assert.match(contentPages, /ProductEdgeNav/);
  assert.match(contentPages, /ProductDetailDisclosure/);
  assert.match(edgeNav, /IntersectionObserver/);
  assert.match(edgeNav, /product-gallery/);
  assert.match(edgeNav, /inert/);
  assert.match(disclosure, /aria-expanded/);
});

test("Better-Experience UX pass: About Us founder 25+ attribution, distinct disclosures, unique visuals, and Contact Undo", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const contentPages = fs.readFileSync(path.join(root, "src/components/pages/ContentPages.tsx"), "utf8");
  const aboutStory = fs.readFileSync(path.join(root, "src/components/pages/AboutStory.tsx"), "utf8");
  const contactForm = fs.readFileSync(path.join(root, "src/components/ContactForm.tsx"), "utf8");
  const gallery = fs.readFileSync(path.join(root, "src/components/pages/ProductGallery.tsx"), "utf8");
  const carousel = fs.readFileSync(path.join(root, "src/components/pages/ProductCarousel.tsx"), "utf8");
  const siteContent = fs.readFileSync(path.join(root, "src/data/site-content.ts"), "utf8");

  assert.match(contentPages, /AboutServicesSequence/);
  assert.match(contentPages, /FounderCounter/);
  assert.match(contentPages, /Franchise-Business-people\.webp/);
  assert.match(contentPages, /\/products\?product=\$\{sector\.slug\}/);
  assert.match(aboutStory, /What we do with you: \$\{service\.title\}/);
  assert.equal(aboutStory.includes("Scroll through our three engagement paths"), false);
  assert.match(aboutStory, /ep-about-service-mobile-visual/);
  assert.match(aboutStory, /target = 25/);
  assert.match(aboutStory, /\$\{target\} plus/);

  assert.match(contactForm, /Register interest\./);
  assert.match(contactForm, /Franchise agreements are in progress\. Tell us where you’d like to offer smart home systems\./);
  assert.equal(contactForm.includes("form-product-note"), false);
  assert.match(contactForm, /form-undo-bar/);
  assert.match(contactForm, /handleUndoRemove/);

  assert.equal(gallery.includes("ep-gallery-previews"), false);
  assert.equal(siteContent.includes("State Grid-certified"), false);
  assert.match(carousel, /tabIndex=\{isSelected \? 0 : -1\}/);
  for (const summary of [
    "Custom robotics for factories and warehouses.",
    "Off-grid solar systems from 8 to 50 kW.",
    "Modular housing, site offices and industrial units.",
    "Franchise agreements are in progress.",
    "Floating villas, lodges and houseboats.",
  ]) {
    assert.ok(siteContent.includes(summary), `Missing cardSummary: ${summary}`);
  }
});

test("Final UX pass: carousel tab keyboard model keeps focus, selection, wraparound, Home/End, and Enter/Space synchronized", () => {
  // Smart Home (index 3) -> ArrowRight -> Marine (index 4), then Enter keeps Marine (4)
  const rightFromSmartHome = resolveTabKeyAction("ArrowRight", 3, 5);
  assert.deepEqual(rightFromSmartHome, { nextIndex: 4, handled: true });

  const enterOnMarine = resolveTabKeyAction("Enter", 4, 5);
  assert.deepEqual(enterOnMarine, { nextIndex: 4, handled: true, keepCurrent: true });

  const spaceOnMarine = resolveTabKeyAction(" ", 4, 5);
  assert.deepEqual(spaceOnMarine, { nextIndex: 4, handled: true, keepCurrent: true });

  // Wraparound both directions + Home/End
  assert.deepEqual(resolveTabKeyAction("ArrowRight", 4, 5), { nextIndex: 0, handled: true });
  assert.deepEqual(resolveTabKeyAction("ArrowLeft", 0, 5), { nextIndex: 4, handled: true });
  assert.deepEqual(resolveTabKeyAction("Home", 3, 5), { nextIndex: 0, handled: true });
  assert.deepEqual(resolveTabKeyAction("End", 1, 5), { nextIndex: 4, handled: true });
  assert.deepEqual(resolveTabKeyAction("Tab", 2, 5), { nextIndex: 2, handled: false });
});

test("Final UX pass: carousel state resolution supports multi-step Back, query sync, Marine deep links, and one-shot focus", () => {
  const slugs = [
    "automation-robotics",
    "solar-energy",
    "prefabricated-steel-structure-units",
    "smart-home-device",
    "floating-houses-and-marine-architecture",
  ];

  // Multi-step sequence 1: /products?product=automation-robotics -> select Energy -> open Solar -> Back
  assert.equal(
    buildSyncedProductUrl("/products", "?product=automation-robotics&utm_source=test", "#range", "solar-energy"),
    "/products?product=solar-energy&utm_source=test#range",
  );
  // Bare /products stays bare /products
  assert.equal(buildSyncedProductUrl("/products", "", "", "solar-energy"), null);
  // Already-synced query is a no-op
  assert.equal(buildSyncedProductUrl("/products", "?product=solar-energy", "", "solar-energy"), null);

  // History state builder preserves custom keys and strips Next.js internal keys
  const sanitizedState = buildHistoryStateWithEntryId(
    { __NA: true, _N: 1, __PRIVATE_NEXTJS_INTERNALS_TREE: ["tree"], customFlag: "keep" },
    "entry-1",
  );
  assert.deepEqual(sanitizedState, { customFlag: "keep", [HISTORY_ENTRY_KEY]: "entry-1" });

  // Returning to originating entry-1 restores Energy + scroll + focus (even if query were stale)
  const savedEnergy = parseSavedCarouselState(
    JSON.stringify({ entryId: "entry-1", slug: "solar-energy", scrollY: 320, restoreFocus: true }),
  );
  assert.deepEqual(
    resolveCarouselIndex({
      querySlug: "automation-robotics",
      savedState: savedEnergy,
      currentEntryId: "entry-1",
      validSlugs: slugs,
    }),
    { index: 1, source: "return", restoreScrollY: 320, restoreFocus: true },
  );

  // Consumed focus or hard reload on the same entry does not steal focus
  assert.deepEqual(
    resolveCarouselIndex({
      querySlug: "solar-energy",
      savedState: savedEnergy,
      currentEntryId: "entry-1",
      validSlugs: slugs,
      isReload: true,
    }),
    { index: 1, source: "return", restoreScrollY: 320, restoreFocus: false },
  );

  // Fresh link (new entry-2 or no entryId) with ?product=automation-robotics wins over unrelated stored state and does not steal focus
  assert.deepEqual(
    resolveCarouselIndex({
      querySlug: "automation-robotics",
      savedState: savedEnergy,
      currentEntryId: "entry-2",
      validSlugs: slugs,
    }),
    { index: 0, source: "query", restoreFocus: false },
  );

  // Multi-step sequence 2: Fresh deep link to Marine wins over unrelated stored state
  assert.deepEqual(
    resolveCarouselIndex({
      querySlug: "floating-houses-and-marine-architecture",
      savedState: savedEnergy,
      currentEntryId: null,
      validSlugs: slugs,
    }),
    { index: 4, source: "query", restoreFocus: false },
  );

  // Bare /products on a fresh entry defaults to index 0 without stealing focus
  assert.deepEqual(
    resolveCarouselIndex({
      querySlug: null,
      savedState: savedEnergy,
      currentEntryId: "entry-3",
      validSlugs: slugs,
    }),
    { index: 0, source: "default", restoreFocus: false },
  );

  // Invalid slug falls back safely to index 0
  assert.deepEqual(
    resolveCarouselIndex({
      querySlug: "non-existent",
      savedState: null,
      currentEntryId: null,
      validSlugs: slugs,
    }),
    { index: 0, source: "default", restoreFocus: false },
  );
});

test("Navigation & Smart Home copy pass: About methodology links to #process and Smart Home states pending status once", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const contentPages = fs.readFileSync(path.join(root, "src/components/pages/ContentPages.tsx"), "utf8");
  const journey = fs.readFileSync(path.join(root, "src/components/sections/Journey.tsx"), "utf8");
  const globalsCss = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
  const contactForm = fs.readFileSync(path.join(root, "src/components/ContactForm.tsx"), "utf8");

  // About -> Home methodology link matches Journey's #process ID and sticky-header scroll margin
  assert.equal(contentPages.includes("/#journey"), false);
  assert.match(contentPages, /href="\/#process">\{ar \? "اطّلع على المنهجية كاملة في الصفحة الرئيسية" : "See the full methodology on Home"\}<\/Link>/);
  assert.match(journey, /id="process"/);
  assert.match(globalsCss, /\[id\] \{ scroll-margin-top: var\(--nav-height\); \}/);

  // Smart Home detail page states pending status once (hero only), with distinct overview, markets, and next step
  const smartHome = sectors.find((item) => item.slug === "smart-home-device");
  assert.ok(smartHome, "smart-home-device sector missing");
  assert.equal(
    smartHome.earlyUseCase,
    "Lighting, energy and security controls. Franchise agreements are in progress.",
  );
  assert.equal(smartHome.model, "Proposed franchise distribution.");
  assert.equal(smartHome.decisiveFactLabel, "");
  assert.equal(smartHome.decisiveFact, "");
  assert.equal(smartHome.markets, "Residential and commercial buildings.");
  assert.equal(smartHome.brief, "Tell us where you’d like to offer smart home systems.");
  assert.equal(smartHome.earlyActionLabel, "Register interest");
  // Catalogue card and contact form each retain their own single pending notice
  assert.equal(smartHome.cardSummary, "Franchise agreements are in progress.");
  assert.match(
    contactForm,
    /Franchise agreements are in progress\. Tell us where you’d like to offer smart home systems\./,
  );
  // Detail renderer omits the redundant status row when decisiveFact is empty, while other 4 sectors keep theirs
  assert.match(contentPages, /sector\.decisiveFactLabel && sector\.decisiveFact/);
  for (const other of sectors.filter((item) => item.slug !== "smart-home-device")) {
    assert.ok(other.decisiveFactLabel && other.decisiveFact, `Expected decisiveFact on ${other.slug}`);
  }
});
