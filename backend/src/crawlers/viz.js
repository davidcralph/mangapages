const fetch = require('node-fetch');

module.exports = async () => {
    const data = await (await fetch('https://www.viz.com/search/series_titles.js', { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62'}})).text();
    // site uses weird code
    const object = JSON.parse(data.split('suggestions = ')[1].replaceAll(';',''));
    let newArray = [];
    object.forEach(item => {
        newArray.push({
            title: item.title,
            site: 'viz',
            url: 'https://www.viz.com/' + item.title.toLowerCase().replaceAll(' ', '-')
        });
    });
    return newArray;
};
