const config = require('../config.json');
const data = require('../data.json');
const dataLightNovel = require('../dataLightNovel.json');
const dataManhwa = require('../dataManhwa.json');
const dataManhua = require('../dataManhua.json');
const { matchSorter } = require('match-sorter');
const isbot = require('isbot');

const rateLimit = require('lambda-rate-limiter')({
  interval: config.ratelimit_time * 1000
}).check;

module.exports = async (req, res) => {
  if (isbot(req.headers['user-agent'])) {
    return res.status(403).send('Forbidden');
  }

  try {
    await rateLimit(500, req.headers['x-real-ip']);
  } catch (error) {
    return res.status(429).send({ 
      message: 'Too many requests' 
    });
  }

  let use = data;
  switch (req.query.type) {
    case 'lightnovel':
      use = dataLightNovel;
      break;
    case 'manhwa':
      use = dataManhwa;
      break;
    case 'manhua':
      use = dataManhua;
      break;
    default:
      break;
  }

  const mangaResults = req.query.input ? matchSorter(use, req.query.input, { keys: ['title', 'site'], threshold: matchSorter.rankings.WORD_STARTS_WITH }) : {
    message: 'input query required'
  };

  res.setHeader('Access-Control-Allow-Origin', '*');
  return res.status(200).send(mangaResults.slice(0, 300));
};