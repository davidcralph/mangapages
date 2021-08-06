const fs = require('fs');

const viz = require('../crawlers/viz.js');
const inky = require('../crawlers/inky.js');
const netcomics = require('../crawlers/netcomics.js');
const crunchy = require('../crawlers/crunchyroll.js');

module.exports = async (log) => {
    let newArray = [];
    newArray = newArray.concat(await crunchy());
    log.info('Crawl Crunchyroll done');

    fs.writeFileSync('./data.json', JSON.stringify(newArray));
    log.info('Crawl write file done');
    Promise.resolve('Success');
};
