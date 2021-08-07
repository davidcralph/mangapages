const fetch = require('node-fetch');

module.exports = async (ua) => {
    const data = await (await fetch('https://www.viz.com/search/series_titles.js', { headers: { 'user-agent': ua }})).text();
    // site uses weird code
    const object = JSON.parse(data.split('suggestions = ')[1].replaceAll(';',''));
    let newArray = [];
    object.forEach(async item => {
        newArray.push({
            title: item.title,
            site: 'viz',
            url: 'https://www.viz.com/' + url
        });
    });
    return newArray;
};
