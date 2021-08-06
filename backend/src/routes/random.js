module.exports = ({
    server,
    data
}) => {
    server.get('/random', () => {
        // the homepage has 4 cards
        return data.sort(() => Math.random() - 0.5).slice(-4);
    });
};
