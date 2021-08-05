const fetch = require('node-fetch');

module.exports = async () => {
    const data = await (await fetch('https://www.viz.com/search/series_titles.js')).text();
    const object = JSON.parse(data.split('suggestions = ')[1].replaceAll(';',''));
    let newArray = [];
    object.forEach(item => {
      newArray.push({
        title: item.title,
        site: 'viz'
      });
    });
    return newArray;
}