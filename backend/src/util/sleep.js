module.exports = (ms) => {
    // use random if none provided
    return new Promise(resolve => setTimeout(resolve, ms || Math.floor(Math.random() * (6000 - 3000 + 1) + 3000)));
}  