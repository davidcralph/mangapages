const router = require('express').Router();

module.exports = (data) => {
    router.get('/search', (req, res) => {
        const mangaResults = req.query.input ? data.filter(element => element.title.toLowerCase().includes(req.query.input.toLowerCase())) : { message: 'input query required' };
        return res.json(mangaResults);
    });

    return router;
}