const fs = require('fs');
const html = fs.readFileSync('rendered_ulanzi_about.html', 'utf8');

// The main page content on Shopify usually lives in a main tag or a specific div
// Let's find all tags that look like <section class="...about..." or <div class="shopify-section...about...">
// Wait, a better way is to find specific known strings and print their parent structure.

const searchStrings = [
    "Create for Creators", // Hero / Purpose
    "Ranked NO.1",         // Stats
    "OUR PURPOSE",         // Purpose
    "OUR MILESTONES",      // Timeline
    "Ulanzi Today",        // Numbers/Map
    "Quick Release"        // Product Ecosystem
];

function getContext(str) {
    let idx = html.indexOf(str);
    if (idx === -1) return "Not found";

    // Find the enclosing <section or <div class="shopify-section"
    let backtrack = html.lastIndexOf('<div id="shopify-section', idx);
    let sectionTag = html.lastIndexOf('<section', idx);
    let startIdx = Math.max(backtrack, sectionTag);

    if (startIdx < 0) startIdx = Math.max(0, idx - 1000);

    // get a chunk
    let chunk = html.substring(startIdx, startIdx + 2500);

    // Strip out SVGs just to reduce noise
    chunk = chunk.replace(/<svg\b[^>]*>(.*?)<\/svg>/gs, '[SVG]');
    // Strip image data uris
    chunk = chunk.replace(/data:image\/[^;]+;base64,[^"]+/g, '[IMG_B64]');

    return chunk;
}

searchStrings.forEach(s => {
    console.log(`\n\n=== SECTION MATCHING: "${s}" ===\n`);
    console.log(getContext(s));
});
