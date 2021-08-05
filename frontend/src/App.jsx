import React from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import './index.scss';

export default class App extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      query: '',
      mangaResults: [],
      random: [],
      done: false
    };
  }

  async onSearch(query) {
    const mangaResults = await (await fetch(`http://localhost:80/search?input=${query}`)).json();
    this.setState({
      mangaResults: mangaResults,
      query: query
    });
  }

  async getData() {
    const random = await (await fetch('http://localhost:80/random')).json();
    this.setState({ 
      random: random,
      done: true 
    });
  }

  componentDidMount() {
    this.getData();
  }

  resultsText() {
    if (this.state.mangaResults.length === 0) {
      return 'No manga found';
    }

    if (this.state.mangaResults.length === 1) {
      return '1 result';
    }

    return this.state.mangaResults.length + ' results';
  }

  render() {
    function getSite(name) {
      if (name === 'viz' || name === 'inky') {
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
              <input className='input' type='search' value={this.state.query} onChange={(data) => this.onSearch(data.target.value)} placeholder='Tokyo Ghoul' />
            </div>
          </div>
        </section>
        <section className='section'>
          <div className='mangaresults'>
            {this.state.query ? <>
            <h2 className='subtitle'>{this.resultsText()}</h2>
              {this.state.mangaResults.map(manga => {
                const site = getSite(manga.site);
                const slug = manga.title.toLowerCase().replaceAll(' ', '-');
                return (
                  <div className='card' key={manga.title + manga.site}>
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
                {this.state.random.map(manga => {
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
}
