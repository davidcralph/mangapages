const comixology = require('./crawlers/comicwalker');
const fs = require('fs');
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36 Edg/92.0.902.62';

comixology(ua).then(comixology => { 
    console.log(comixology); 
    fs.writeFileSync('./comixology.json', JSON.stringify(comixology));
});