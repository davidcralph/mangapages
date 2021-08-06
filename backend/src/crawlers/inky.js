const fetch = require('node-fetch');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = async () => {
    // user agent is set so we don't look like a bot and get IP banned
    // worst case scenario is the site blocks outside requests and that will suck
    const data = await (await fetch('https://inky-pen.com/catalog/get?page=0&typeID=2', { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62'}})).json();
    let count = 0;
    let newArray = [];
    // should make this random to seem less like a bot!
    sleep(2000);
    for (let i = 0; i < data.totalPages; i++) {
        const data = await (await fetch(`https://inky-pen.com/catalog/get?page=${count}&typeID=2`, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62'}})).json();
        sleep(3000);
        const object = data.viewModels;
        object.forEach(item => {
            newArray.push({
                title: item.title,
                site: 'inky'
            });
        });
        count++;
    }
    return newArray;
};
