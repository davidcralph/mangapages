module.exports = () => {
    // random ms
    return new Promise(resolve => setTimeout(resolve, Math.floor(Math.random() * (9000 - 2000 + 1) + 2000)));
}  