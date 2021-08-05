const fetch = require('node-fetch');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = async () => {
    const data = await (await fetch('https://inky-pen.com/catalog/get?page=0&typeID=2')).json();
    let count = 0;
    let newArray = [];
    sleep(2000);
    for (let i = 0; i < data.totalPages; i++) {
        const data = await (await fetch(`https://inky-pen.com/catalog/get?page=${count}&typeID=2`)).json();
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
}