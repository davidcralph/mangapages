const fs = require('fs');

const viz = require('../crawlers/viz.js');
const inky = require('../crawlers/inky.js');
const netcomics = require('../crawlers/netcomics.js');

module.exports = async (log) => {
    let newArray = [];
    newArray = newArray.concat(await viz());
    log.info('Crawl Viz done');
    newArray = newArray.concat(await inky());
    log.info('Crawl Inky done');
    newArray = newArray.concat(await netcomics());
    log.info('Crawl Netcomics done');

    fs.writeFileSync('./data.json', JSON.stringify(newArray));
    log.info('Crawl write file done');
    Promise.resolve('Success');
};
