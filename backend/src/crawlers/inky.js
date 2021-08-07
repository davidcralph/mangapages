const fetch = require('node-fetch');
const sleep = require('../util/sleep');

module.exports = async () => {
    // user agent is set so we don't look like a bot and get IP banned
    // worst case scenario is the site blocks outside requests and that will suck
    const data = await (await fetch('https://inky-pen.com/catalog/get?page=0&typeID=2', { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62'}})).json();
    let count = 0;
    let newArray = [];
    sleep();
    for (let i = 0; i < data.totalPages; i++) {
        await sleep();
        const data = await (await fetch(`https://inky-pen.com/catalog/get?page=${count}&typeID=2`, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62'}})).json();
        const object = data.viewModels;
        object.forEach(item => {
            newArray.push({
                title: item.title,
                site: 'inky',
                url: 'https://www.nintendo.com/games/detail/inkypen-switch/'
            });
        });
        count++;
    }
    return newArray;
};
