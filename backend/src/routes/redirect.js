const fetch = require('node-fetch');
const cheerio = require('cheerio');
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.77 Safari/537.36';

module.exports = ({
    server
}) => {
    server.get('/viz', () => { 
        return {
            message: 'input param required'
        }
    });

    server.get('/mal', () => { 
        return {
            message: 'input param required'
        }
    });

    server.get('/viz/:slug', async (req, res) => {
        const search = await (await fetch('https://www.viz.com/search?search=' + req.params.slug, { headers: { 'user-agent': ua }})).text();
        const $ = cheerio.load(search);
        res.redirect('https://www.viz.com' + $('.o_property-link').attr('href'), 302);
    });

    server.get('/mal/:slug', async (req, res) => {
        const data = await (await fetch(`https://myanimelist.net/search/prefix.json?type=manga&keyword=${req.params.slug}`)).json();
        res.redirect(data.categories[0].items[0].url, 302);
    });
};
