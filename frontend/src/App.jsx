import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import viz from './viz.json';
import crunchy from './crunchy.json';

import './index.scss';

export default function App() {
  const [query, updateQuery] = useState('');

  let newArray = [];
  viz.forEach(item => {
    newArray.push({
      title: item.title,
      site: 'viz'
    });
  });

  crunchy.forEach(item => {
    newArray.push({
      title: item.title,
      site: 'crunchy'
    });
  });

  const mangaResults = query ? newArray.filter(element => element.title.toLowerCase().includes(query.toLowerCase())) : newArray

  function onSearch({ currentTarget }) {
    updateQuery(currentTarget.value);
  }

  function resultsText() {
    if (mangaResults.length === 0) {
      return 'No manga found';
    }

    if (mangaResults.length === 1) {
      return '1 result';
    }

    return mangaResults.length + ' results';
  }

  function getSite(name) {
    if (name === 'viz') {
      return {
        url: 'https://www.viz.com/',
        urlpart2: '',
        icon: 'https://www.viz.com/favicon/apple-touch-icon.png'
      }
    } else if (name === 'crunchy') {
      return {
        url: 'https://www.crunchyroll.com/comics/manga/',
        urlpart2: '/volumes',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Crunchyroll_Logo.png'
      }
    }
  }

  return (
    <>
      <section className='hero is-info is-large header-image'>
        <Navbar/>
        <div className='hero-body'>
          <div className='container has-text-centered'>
            <h1 className='title'>Search for a manga...</h1>
            <input className='input' type='search' value={query} onChange={onSearch} placeholder='Tokyo Ghoul' />
          </div>
        </div>
      </section>
      <section className='section'>
        <div className='mangaresults'>
          {query ? <>
          <h2 className='subtitle'>{resultsText()}</h2>
            {mangaResults.map(manga => {
              const site = getSite(manga.site);
              const slug = manga.title.toLowerCase().replaceAll(' ', '-');
              return (
                <div className='card' key={manga.title}>
                  <div className='card-content'>
                    <div className='content'>
                      <span>{manga.title}</span>
                      <div className='wheretoview'>
                          <a href={site.url + manga.title.toLowerCase().replaceAll(' ', '-')}>
                            <img src={site.icon} alt={manga.site + ' icon'}/>
                          </a>
                      </div>
                      <br/>
                      <a className='mal-info' href={'https://manga.ohlookitsderpy.workers.dev/mal/' + slug}>MyAnimeList</a>
                    </div>
                  </div>
                </div>
              )
            })}
          </> : <>
            <h2 className='subtitle'>Random Manga</h2>
            <div className='recommended-row'>
              {mangaResults.sort(() => Math.random() - 0.5).slice(-4).map(manga => {
                const site = getSite(manga.site);
                const slug = manga.title.toLowerCase().replaceAll(' ', '-');
                return (
                  <div className='card' key={manga.title}>
                    <div className='card-content'>
                      <div className='content'>
                        <span>{manga.title}</span>
                        <div className='wheretoview'>
                          <a href={site.url + slug}>
                            <img src={site.icon} alt={manga.site + ' icon'}/>
                          </a>
                        </div>
                        <br/>
                        <a className='mal-info' href={'https://manga.ohlookitsderpy.workers.dev/mal/' + slug}>MyAnimeList</a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>}
        </div>
      </section>
      <Footer/>
    </>
  );
}
