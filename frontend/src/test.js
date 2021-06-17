const array = require('./viz.json');

let newArray = [];
array.forEach(item => {
    newArray.push(item.title)
})
console.log(newArray)