const config = require('../config.json');
const fetch = require('node-fetch');
const cheerio = require('cheerio');
const isbot = require('isbot');
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.77 Safari/537.36';

const rateLimit = require('lambda-rate-limiter')({
  interval: config.ratelimit_time * 1000
}).check;

module.exports = async (req, res) => {
  if (isbot(req.headers['user-agent'])) {
    return res.status(403).send('Forbidden');
  }

  try {
    await rateLimit(50, req.headers['x-real-ip']);
  } catch (error) {
    return res.status(429).send({ 
      message: 'Too many requests' 
    });
  }

  if (!req.query.slug) {
    return res.status(401).send({
      message: 'Input param required'
    });
  }

  const search = await (await fetch('https://www.viz.com/search?search=' + req.query.slug, { headers: { 'user-agent': ua }})).text();
  const $ = cheerio.load(search);
  return res.redirect('https://www.viz.com' + $('.o_property-link').attr('href'), 302);
};