const fetch = require('node-fetch');

module.exports = async () => {
    const object = await (await fetch('https://beta-api.netcomics.com/api/v1/title/search/text?no=1&size=500000&text=', { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62'}})).json();
    let newArray = [];
    object.data.forEach(item => {
        newArray.push({
            title: item.title_name,
            site: 'netcomics',
            url: 'https://www.netcomics.com/us/comic/' + item.title_name.toLowerCase().replaceAll(' ', '-')
        });
    });
    return newArray;
};
