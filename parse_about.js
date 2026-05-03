const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('ulanzi_about_source.html', 'utf8');
const $ = cheerio.load(html);

// We want to find the main content element and dump its structure
const main = $('#MainContent');
console.log(`Found main content: ${main.length > 0}`);

let sections = [];
main.find('.shopify-section').each((i, el) => {
    let id = $(el).attr('id');
    let classes = $(el).attr('class');
    // We get the first nested div as a structural hint
    let firstDivClass = $(el).children('div').attr('class');
    
    // Check if it has an image or video
    let media = $(el).find('img, video').length;
    
    sections.push({
        index: i,
        id: id,
        classes: classes,
        innerClass: firstDivClass,
        mediaCount: media,
        textPreview: $(el).text().replace(/\s+/g, ' ').trim().substring(0, 100)
    });
});

console.log(JSON.stringify(sections, null, 2));

// Save the raw HTML of the main sections to analyze their exact UI/CSS
fs.writeFileSync('about_sections.html', main.html());
