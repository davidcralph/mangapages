const fetch = require('node-fetch');
const cheerio = require('cheerio');
const sleep = require('../util/sleep');

module.exports = async (ua) => {
    const data = await (await fetch('https://www.viz.com/search/series_titles.js', { headers: { 'user-agent': ua }})).text();
    // site uses weird code
    const object = JSON.parse(data.split('suggestions = ')[1].replaceAll(';',''));
    let newArray = [];
    object.forEach(async item => {
        let url = item.title.toLowerCase().replaceAll(' ', '-');
        // viz site sucks so we have to manually get the url for some things
        if (!item.title.match(/^[0-9a-z]+$/)) {
            await sleep();
            const search = await (await fetch('https://www.viz.com/search?search=', { headers: { 'user-agent': ua }})).text();
            const $ = cheerio.load(search);
            url = $('.o_property-link').text().trim();
        }

        newArray.push({
            title: item.title,
            site: 'viz',
            url: 'https://www.viz.com/' + url
        });
    });
    return newArray;
};
