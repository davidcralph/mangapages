const config = require('../config.json');
const fetch = require('node-fetch');
const isbot = require('isbot');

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

  const data = await (await fetch(`https://myanimelist.net/search/prefix.json?type=manga&keyword=${req.query.slug}`)).json();

  return res.redirect(data.categories[0].items[0].url, 302);
};