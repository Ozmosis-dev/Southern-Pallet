import assert from "node:assert/strict";

const baseUrl = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";

const routes = [
  { path: "/pallet-supply", sectionPrefix: "/#", activeLabel: "Products" },
  { path: "/pallet-supply/heat-treated-pallets", sectionPrefix: "/#", activeLabel: "Products" },
  { path: "/locations/poplarville-ms", sectionPrefix: "/#", activeLabel: "Poplarville" },
  { path: "/blog/grade-a-vs-grade-b-pallets", sectionPrefix: "/#", activeLabel: "Blog" },
  {
    path: "/blog/creating-custom-wood-pallets",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Blog",
  },
  { path: "/", sectionPrefix: "#", homeHref: "#home" },
  {
    path: "/contact",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Contact",
  },
  { path: "/blog", sectionPrefix: "/#", homeHref: "/", activeLabel: "Blog" },
  {
    path: "/blog/where-to-buy-used-pallets",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Blog",
  },
  {
    path: "/blog/pallet-recycling-environmental-benefits",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Blog",
  },
  {
    path: "/blog/cost-effective-pallet-management-strategies",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Blog",
  },
  {
    path: "/recycle-pallets",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Recycle Pallets",
  },
  {
    path: "/careers",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Careers",
  },
  {
    path: "/pallet-services",
    sectionPrefix: "/#",
    homeHref: "/",
    activeLabel: "Services",
  },
];

const sectionLinks = [
  ["About Us", "about"],
  ["Delivery", "delivery"],
];

function getLinkHrefs(html, label) {
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const linkPattern = new RegExp(
    `<a\\b[^>]*href="([^"]*)"[^>]*>\\s*${escapedLabel}\\s*</a>`,
    "g",
  );

  return [...html.matchAll(linkPattern)].map((match) => match[1]);
}

function hasActiveLink(html, label) {
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const linkPattern = new RegExp(
    `<a\\b[^>]*aria-current="page"[^>]*>\\s*${escapedLabel}\\s*</a>|<a\\b(?=[^>]*>\\s*${escapedLabel}\\s*</a>)[^>]*aria-current="page"[^>]*>`,
  );
  return linkPattern.test(html);
}

for (const route of routes) {
  const response = await fetch(`${baseUrl}${route.path}`);
  assert.equal(response.status, 200, `${route.path} should render successfully`);

  const html = await response.text();

  for (const [label, section] of sectionLinks) {
    const hrefs = getLinkHrefs(html, label);
    const expectedHref = `${route.sectionPrefix}${section}`;

    assert.ok(hrefs.length > 0, `${route.path} should render the ${label} link`);
    assert.ok(
      hrefs.every((href) => href === expectedHref),
      `${route.path} ${label} links should target ${expectedHref}; received ${hrefs.join(", ")}`,
    );
  }

  const servicesHrefs = getLinkHrefs(html, "Services");
  assert.ok(servicesHrefs.length > 0, `${route.path} should render the Services link`);
  assert.ok(
    servicesHrefs.every((href) => href === "/pallet-services"),
    `${route.path} Services links should target /pallet-services; received ${servicesHrefs.join(", ")}`,
  );

  for (const [label, href] of [["Products", "/pallet-supply"], ["Poplarville", "/locations/poplarville-ms"]]) {
    const hrefs = getLinkHrefs(html, label);
    assert.ok(hrefs.length > 0, `${route.path} should render ${label}`);
    assert.ok(hrefs.every((value) => value === href), `${label} should target ${href}`);
  }

  const careersHrefs = getLinkHrefs(html, "Careers");
  assert.ok(
    careersHrefs.length > 0,
    `${route.path} should render the Careers link`,
  );

  const contactHrefs = getLinkHrefs(html, "Contact");
  assert.ok(
    contactHrefs.length > 0,
    `${route.path} should render the Contact link`,
  );
  assert.ok(
    contactHrefs.every((href) => href === "/contact"),
    `${route.path} Contact links should target /contact; received ${contactHrefs.join(", ")}`,
  );
  assert.ok(
    careersHrefs.every((href) => href === "/careers"),
    `${route.path} Careers links should target /careers; received ${careersHrefs.join(", ")}`,
  );

  assert.match(
    html,
    /<a\b(?=[^>]*href="tel:\+16017465012")(?=[^>]*aria-label="Call Southern Pallet Recycling at \(601\) 746-5012")[^>]*>/,
    `${route.path} should render the header phone call action`,
  );

  if (route.activeLabel) {
    assert.ok(
      hasActiveLink(html, route.activeLabel),
      `${route.path} should mark ${route.activeLabel} as the current page`,
    );
  }
}

console.log(`Header navigation verified across ${routes.length} routes.`);
