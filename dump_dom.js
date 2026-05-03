const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: "new" });
        const page = await browser.newPage();

        await page.setViewport({ width: 1920, height: 1080 });
        await page.goto('https://www.ulanzi.com/pages/about-ulanzi', { waitUntil: 'networkidle2' });

        // Scroll down slowly to trigger all lazy loading and animations
        await page.evaluate(async () => {
            await new Promise((resolve) => {
                let totalHeight = 0;
                let distance = 500;
                let timer = setInterval(() => {
                    let scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance);
                    totalHeight += distance;

                    if (totalHeight >= scrollHeight - window.innerHeight) {
                        clearInterval(timer);
                        resolve();
                    }
                }, 200);
            });
        });

        // Wait a bit more for final rendering
        await new Promise(r => setTimeout(r, 2000));

        // Get the full HTML
        const html = await page.evaluate(() => document.documentElement.outerHTML);
        fs.writeFileSync('rendered_ulanzi_about.html', html);

        console.log("Successfully dumped rendered HTML to rendered_ulanzi_about.html");
        await browser.close();
    } catch (err) {
        console.error("Puppeteer Error:", err);
    }
})();
