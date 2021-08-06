const fs = require('fs');

const viz = require('../crawlers/viz.js');
const inky = require('../crawlers/inky.js');
const netcomics = require('../crawlers/netcomics.js');

module.exports = async () => {
    let newArray = [];
    newArray = newArray.concat(await viz());
    console.log('viz done');
    newArray = newArray.concat(await inky());
    console.log('inky done');
    newArray = newArray.concat(await netcomics());
    console.log('netcomics done');

    fs.writeFileSync('./data.json', JSON.stringify(newArray));
    Promise.resolve('Success');
}