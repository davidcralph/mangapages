const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const BlockResourcesPlugin = require('puppeteer-extra-plugin-block-resources');
const sleep = require('../util/sleep');

puppeteer.use(StealthPlugin());
puppeteer.use(BlockResourcesPlugin(new Set(['image', 'stylesheet', 'script', 'font'])));

module.exports = async () => {
    // azuki has no api, unfortunately
    const browser = await puppeteer.launch();

    // todo: automate this
    let currentPages = 6;
    let newArray = [];

    for (let i = 0; i < currentPages; i++) {
        // should make this random to seem less like a bot!
        sleep(2000);
        const page = await browser.newPage();
        await page.goto('https://www.azuki.co/series/' + i);

        const list = await page.evaluate(() => {
            const titles = document.querySelectorAll('.a-card-link');
            let array = [];

            titles.forEach(title => {
               array.push({
                  title: title.innerText,
                  site: 'azuki'
               });
            });
            return array;
        });
        newArray.push(list);
    }

    await browser.close();

    return newArray;
};
