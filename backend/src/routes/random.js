const router = require('express').Router();

module.exports = (data) => {
    router.get('/random', (req, res) => {
        res.send(data.sort(() => Math.random() - 0.5).slice(-4))
    });

    return router;
}