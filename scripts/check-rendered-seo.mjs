import assert from "node:assert/strict";

const baseUrl = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const canonicalOrigin = "https://southernpallet.co";

const publicRoutes = [
  {
    path: "/",
    title: "Heat Treated Pallets Company Poplarville for Quality Pallets",
  },
  {
    path: "/contact",
    title: "Contact Our Pallet Team | Southern Pallet Recycling",
  },
  {
    path: "/recycle-pallets",
    title: "Wood Pallet Recycling Company | Southern Pallet Recycling",
  },
  {
    path: "/pallet-services",
    title: "Pallet Pickup Service & Supply | Southern Pallet Recycling",
  },
  {
    path: "/pallet-supply",
    title: "New & Used Pallets for Sale | Southern Pallet Recycling",
  },
  {
    path: "/locations/poplarville-ms",
    title: "Reliable Pallet Delivery Poplarville for Local Businesses",
    schemaType: "Service",
  },
  {
    path: "/pallet-supply/heat-treated-pallets",
    title: "Heat Treated Pallets for Export | Southern Pallet Recycling",
    schemaType: "Service",
  },
  {
    path: "/blog/grade-a-vs-grade-b-pallets",
    title: "Grade A vs Grade B Pallets: A Buying Guide | Southern Pallet Recycling",
    schemaType: "BlogPosting",
  },
  {
    path: "/blog/creating-custom-wood-pallets",
    title: "Custom Wood Pallets: Design and Build | Southern Pallet Recycling",
    schemaType: "BlogPosting",
  },
  {
    path: "/careers",
    title: "Pallet Careers in Poplarville, MS | Southern Pallet Recycling",
  },
  {
    path: "/blog",
    title: "Wood Pallet Guides | Southern Pallet Recycling",
  },
  {
    path: "/blog/where-to-buy-used-pallets",
    title: "Where to Buy Used Pallets | Southern Pallet Recycling",
    schemaType: "BlogPosting",
  },
  {
    path: "/blog/pallet-recycling-environmental-benefits",
    title: "Wood Pallet Recycling Benefits | Southern Pallet Recycling",
    schemaType: "BlogPosting",
  },
  {
    path: "/blog/cost-effective-pallet-management-strategies",
    title: "How to Reduce Pallet Costs | Southern Pallet Recycling",
    schemaType: "BlogPosting",
  },
];

function getAttribute(html, tagPattern, attribute) {
  const match = html.match(tagPattern);
  if (!match) return null;
  return match[0].match(new RegExp(`${attribute}="([^"]*)"`))?.[1] ?? null;
}

function decodeHtmlText(value) {
  return value
    ?.replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'");
}

function getJsonLd(html) {
  const scripts = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ];
  return scripts.map((match) => JSON.parse(match[1]));
}

function containsType(value, expectedType) {
  if (Array.isArray(value)) {
    return value.some((item) => containsType(item, expectedType));
  }
  if (!value || typeof value !== "object") return false;
  if (
    value["@type"] === expectedType ||
    (Array.isArray(value["@type"]) && value["@type"].includes(expectedType))
  ) {
    return true;
  }
  return Object.values(value).some((item) => containsType(item, expectedType));
}

function findTypedNode(value, expectedType) {
  if (Array.isArray(value)) {
    for (const item of value) {
      const match = findTypedNode(item, expectedType);
      if (match) return match;
    }
    return null;
  }
  if (!value || typeof value !== "object") return null;
  if (
    value["@type"] === expectedType ||
    (Array.isArray(value["@type"]) && value["@type"].includes(expectedType))
  ) {
    return value;
  }
  for (const item of Object.values(value)) {
    const match = findTypedNode(item, expectedType);
    if (match) return match;
  }
  return null;
}

for (const route of publicRoutes) {
  const response = await fetch(`${baseUrl}${route.path}`);
  assert.equal(response.status, 200, `${route.path} should return 200`);
  const html = await response.text();

  const renderedTitle = decodeHtmlText(
    html.match(/<title>(.*?)<\/title>/)?.[1],
  );
  assert.equal(renderedTitle, route.title, `${route.path} title should be exact`);

  const descriptions = [
    ...html.matchAll(/<meta[^>]*name="description"[^>]*>/g),
  ];
  assert.equal(
    descriptions.length,
    1,
    `${route.path} should have one meta description`,
  );
  const description = getAttribute(
    html,
    /<meta[^>]*name="description"[^>]*>/,
    "content",
  );
  assert.ok(
    description && description.length >= 120 && description.length <= 170,
    `${route.path} description should be 120-170 characters; received ${description?.length}`,
  );

  const canonicals = [
    ...html.matchAll(/<link[^>]*rel="canonical"[^>]*>/g),
  ];
  assert.equal(
    canonicals.length,
    1,
    `${route.path} should have one canonical`,
  );
  assert.equal(
    getAttribute(html, /<link[^>]*rel="canonical"[^>]*>/, "href"),
    `${canonicalOrigin}${route.path === "/" ? "" : route.path}`,
    `${route.path} canonical should use the production domain`,
  );

  const robots = getAttribute(
    html,
    /<meta[^>]*name="robots"[^>]*>/,
    "content",
  );
  assert.doesNotMatch(
    robots ?? "",
    /noindex/,
    `${route.path} should be indexable`,
  );

  const jsonLd = getJsonLd(html);
  assert.ok(jsonLd.length > 0, `${route.path} should render valid JSON-LD`);
  if (route.schemaType) {
    assert.ok(
      jsonLd.some((value) => containsType(value, route.schemaType)),
      `${route.path} should render ${route.schemaType} JSON-LD`,
    );
  }

  if (route.path === "/") {
    const business = jsonLd
      .map((value) => findTypedNode(value, "LocalBusiness"))
      .find(Boolean);
    assert.ok(business, "homepage should render LocalBusiness JSON-LD");
    assert.equal(business.name, "Southern Pallet Recycling");
    assert.equal(business.legalName, "Southern Pallet Recycling");
    assert.equal(business.alternateName, undefined);
    assert.equal(business.url, canonicalOrigin);
    assert.equal(business.telephone, "+16017465012");
    assert.equal(business.priceRange, "$4.00 and up");
    assert.equal(business.address?.streetAddress, "119 Industrial Park Dr");
    assert.equal(business.address?.addressLocality, "Poplarville");
    assert.equal(business.address?.addressRegion, "MS");
    assert.equal(business.address?.postalCode, "39470");
    assert.equal(business.geo?.latitude, 30.827312000955);
    assert.equal(business.geo?.longitude, -89.524405075319);
    assert.equal(
      business.location?.[0]?.name,
      "Southern Pallet Recycling Primary Manufacturing and Recycling Facility",
    );
    assert.equal(
      business.location?.[1]?.name,
      "Southern Pallet Recycling Satellite Corporate Office",
    );
    assert.equal(business.contactPoint?.url, `${canonicalOrigin}/contact`);
    assert.equal(business.openingHoursSpecification?.opens, "07:00");
    assert.equal(business.openingHoursSpecification?.closes, "16:00");
  }
}

for (const route of ["/thank-you", "/private/business-plan"]) {
  const response = await fetch(`${baseUrl}${route}`);
  assert.equal(response.status, 200, `${route} should return 200`);
  const html = await response.text();
  const robots = getAttribute(
    html,
    /<meta[^>]*name="robots"[^>]*>/,
    "content",
  );
  assert.match(robots ?? "", /noindex/, `${route} should render noindex`);
  assert.equal(
    getAttribute(html, /<link[^>]*rel="canonical"[^>]*>/, "href"),
    `${canonicalOrigin}${route}`,
    `${route} should use a self-referencing canonical`,
  );
}

const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
assert.equal(robotsResponse.status, 200, "robots.txt should return 200");
const robots = await robotsResponse.text();
assert.match(robots, /Sitemap: https:\/\/southernpallet\.co\/sitemap\.xml/);
assert.doesNotMatch(robots, /_next|private|thank-you/);

const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200, "sitemap.xml should return 200");
const sitemap = await sitemapResponse.text();
for (const route of publicRoutes) {
  const expectedUrl = `${canonicalOrigin}${route.path}`;
  assert.match(sitemap, new RegExp(`<loc>${expectedUrl}</loc>`));
}
assert.doesNotMatch(sitemap, /thank-you|private/);

console.log(
  `Rendered SEO verified across ${publicRoutes.length} public routes, 2 noindex routes, robots.txt, and sitemap.xml.`,
);
