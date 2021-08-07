module.exports = ({
    server,
    data
}) => {
    server.get('/search', (req) => {
        const mangaResults = req.query.input ? data.filter(element => element.title && element.title.toLowerCase().includes(req.query.input.toLowerCase())) : {
            message: 'input query required'
        };
        return mangaResults.slice(0, 300);
    });
};
