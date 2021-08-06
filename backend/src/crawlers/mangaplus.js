const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const BlockResourcesPlugin = require('puppeteer-extra-plugin-block-resources');

puppeteer.use(StealthPlugin());
puppeteer.use(BlockResourcesPlugin(new Set(['image', 'stylesheet', 'script', 'font'])));

module.exports = async () => {
    // until i can figure out how their api works, we will have to do with using puppeteer
    // slower, but works
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto('https://mangaplus.shueisha.co.jp/manga_list/all');

    await page.waitForSelector('.AllTitle-module_title_20PzS', {
        visible: true
    });

    const list = await page.evaluate(() => {
        let newArray = [];
        // this will probably need changing often
        const titles = document.querySelectorAll('.AllTitle-module_title_20PzS');
        titles.forEach(title => {
           newArray.push({
              title: title.innerText,
              site: 'mangaplus'
           });
        });
    
        return newArray;
    });
    
    await browser.close();

    return list;
};
