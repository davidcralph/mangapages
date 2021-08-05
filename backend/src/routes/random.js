module.exports = ({
    server,
    data
}) => {
    server.get('/random', () => {
        return data.sort(() => Math.random() - 0.5).slice(-4);
    });
}