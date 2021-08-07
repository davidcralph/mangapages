const { matchSorter } = require('match-sorter');

module.exports = ({
    server,
    data
}) => {
    server.get('/search', (req) => {
        const mangaResults = req.query.input ? matchSorter(data, req.query.input, { keys: ['title', 'site'], threshold: matchSorter.rankings.WORD_STARTS_WITH }) : {
            message: 'input query required'
        };
        return mangaResults.slice(0, 300);
    });
};
