const fs = require('fs');
const html = fs.readFileSync('ulanzi_about_source.html', 'utf8');

// Find all shopify-section divs
let matches = [...html.matchAll(/class="shopify-section[^"]*"/g)];
let sections = [];

// A rough parser to find the section block start
let sectionRegex = /<div id="(shopify-section-[^"]+)" class="(shopify-section[^"]*)"/g;
let match;

while ((match = sectionRegex.exec(html)) !== null) {
    let id = match[1];
    let classStr = match[2];
    let startIndex = match.index;

    // find next shopify-section or end of main
    let nextMatchIndex = html.indexOf('<div id="shopify-section', startIndex + 10);
    if (nextMatchIndex === -1) nextMatchIndex = startIndex + 50000; // max reasonable

    let chunk = html.substring(startIndex, nextMatchIndex);

    // Is it part of the main page? Only care about sections after "About Ulanzi" or similar indicators
    let textPreview = chunk.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').substring(0, 150).trim();

    sections.push({
        id: id,
        class: classStr,
        preview: textPreview
    });
}

console.log(JSON.stringify(sections.filter(s => s.preview.length > 5 && !s.id.includes('header') && !s.id.includes('footer')), null, 2));
