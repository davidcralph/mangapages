const fetch = require('node-fetch');

module.exports = async (ua) => {
    const object = await (await fetch('https://api.j-novel.club/api/mangaSeries', { headers: { 'user-agent': ua }})).json();
    let newArray = [];
    object.data.forEach(item => {
        newArray.push({
            title: item.title,
            site: 'j-novel',
            url: 'https://j-novel.club/series/' + item.titleslug
        });
    });
    return newArray;
};
