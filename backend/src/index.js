const express = require('express');
const app = express();

const cors = require('cors');

app.use(cors());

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

app.use(require('./routes/random.js')(data));
app.use(require('./routes/search.js')(data));

app.get('/', (_req, res) => {
    res.status(200).send({
        message: 'hello world'
    });
});

app.listen(80);