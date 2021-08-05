const fetch = require('node-fetch');

const doStuff = async () => {
    const response = await fetch('https://www.whatsmyua.info/');
    const json = await response.text();
    console.log(json);
}

doStuff();