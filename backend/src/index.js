const config = require('./config.json');

const log = require('pino')({ 
    level: config.log.level,
    prettyPrint: config.log.prettyPrint
});

const Interval = require('./util/interval.js');
const crawl = require('./util/crawl.js');
const fs = require('fs');

if (!fs.existsSync('./data.json')) { 
    fs.writeFileSync('./data.json', '[]');
    this.log.info('Created data.json file');
}

let data = require('./data.json');
if (data.length === 0) {
    log.info('Crawl started..');
    crawl(log).then(() => {
        // refresh data
        delete require.cache[require.resolve('./data.json')];
        data = require('./data.json');
        log.info('Crawl finished!');
    });
}

// in theory, this should get new data every week. 
// chances are, this will break horribly and the whole thing will fail
Interval(() => {
    log.info('Crawl started..');
    crawl(log).then(() => {
        // refresh data
        delete require.cache[require.resolve('./data.json')];
        data = require('./data.json');
        log.info('Crawl finished!');
    });
 }, Number(604800000), 'crawl');

const Server = require('./structures/server.js');
 
new Server(config, data, log).run();