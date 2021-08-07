const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const BlockResourcesPlugin = require('puppeteer-extra-plugin-block-resources');
const sleep = require('../util/sleep');

puppeteer.use(StealthPlugin());
puppeteer.use(BlockResourcesPlugin(new Set(['image', 'stylesheet', 'script', 'font'])));

module.exports = async () => {
    // did you know comicwalker has no api?
    const browser = await puppeteer.launch();

    let newArray = [];

    const page = await browser.newPage();
    await page.goto('https://comic-walker.com/');
    const categories = await page.evaluate(() => {
        let list = [];
        document.querySelectorAll('#sideMagazineLabel a').forEach(i => list.push(i.href));
        return list;
    });

    categories.forEach(async category => {
        await sleep();
        await page.goto(category);

        const list = await page.evaluate(() => {
            const divs = document.querySelectorAll('.tileList');
            let array = [];

            divs.forEach(div => {
               array.push({
                  title: div.querySelector('h3').innerText,
                  site: 'comicwalker',
                  url: div.querySelector('a').href
               });
            });
            return array;
        });
        newArray = newArray.concat(list);
    });

    await browser.close();

    return newArray;
};
