// get data
const Interval = require('./util/interval.js');
const crawl = require('./util/crawl.js');

let data = require('./util/data.json');

Interval(() => {
    console.log('start crawl');
    crawl().then(() => {
        delete require.cache[require.resolve('./util/data.json')];
        data = require('./util/data.json');
        console.log('finish crawl');
    });
 }, Number(604800000), 'crawl');

const Server = require('./structures/server.js');
 
new Server('', data).run();