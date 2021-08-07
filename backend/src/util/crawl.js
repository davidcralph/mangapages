const fs = require('fs');

const viz = require('../crawlers/viz.js');
const inky = require('../crawlers/inky.js');
const netcomics = require('../crawlers/netcomics.js');
const crunchy = require('../crawlers/crunchyroll.js');
const mangaplus = require('../crawlers/mangaplus.js');
const azuki = require('../crawlers/azuki.js');
const bookwalker = require('../crawlers/bookwalker.js');

module.exports = async (log) => {
    let newArray = [];
    // node-fetch
    newArray = newArray.concat(await viz());
    log.info('Crawl Viz done');
    newArray = newArray.concat(await netcomics());
    log.info('Crawl Netcomics done');
    newArray = newArray.concat(await inky());
    log.info('Crawl Inky done');

    // puppeteer
    newArray = newArray.concat(await crunchy());
    log.info('Crawl Crunchyroll done');
    newArray = newArray.concat(await mangaplus());
    log.info('Crawl MangaPlus done');
    newArray = newArray.concat(await azuki());
    log.info('Crawl Azuki done');
    newArray = newArray.concat(await bookwalker());
    log.info('Crawl Bookwalker done');

    fs.writeFileSync('./data.json', JSON.stringify(newArray));
    log.info('Crawl write file done');
    Promise.resolve('Success');
};
