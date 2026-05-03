const fs = require('fs');

const extractAndFormat = () => {
    let html = fs.readFileSync('rendered_ulanzi_about.html', 'utf8');

    // We just need the innerHTML of specific div blocks
    // Let's use a simple regex to pull all <section id="shopify-section-template..."> inside the main block
    const $ = require('cheerio').load(html);

    let results = [];
    $('.shopify-section').each((i, el) => {
        let textMatch = $(el).text().replace(/\s+/g, ' ');
        if (textMatch.includes("Create for Creators") ||
            textMatch.includes("Ranked NO.1") ||
            textMatch.includes("OUR MILESTONES") ||
            textMatch.includes("OUR PURPOSE")) {

            let id = $(el).attr('id');
            // Clean it up
            $(el).find('style').remove();
            $(el).find('script').remove();
            $(el).find('svg').replaceWith('[SVG]');
            $(el).find('img').replaceWith('[IMG]');

            // Just get the skeleton structure
            let skeleton = $(el).html().replace(/<span[^>]*>.*?<\/span>/g, '[SPAN]');

            results.push(`===== SECTION ID: ${id} =====\n${skeleton.substring(0, 1500)}`);
        }
    });

    fs.writeFileSync('about_skeleton.txt', results.join('\n\n\n'));
    console.log("Saved skeleton to about_skeleton.txt");
}

extractAndFormat();
