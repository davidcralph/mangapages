// get data
const Interval = require('./util/interval.js');
const crawl = require('./util/crawl.js');
const fs = require('fs');

if (!fs.existsSync('./data.json')) { 
    fs.writeFileSync('./data.json', '[]');
}

let data = require('./data.json');

Interval(() => {
    console.log('start crawl');
    crawl().then(() => {
        delete require.cache[require.resolve('./data.json')];
        data = require('./data.json');
        console.log('finish crawl');
    });
 }, Number(604800000), 'crawl');

const Server = require('./structures/server.js');
 
new Server('', data).run();