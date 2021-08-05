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
      done: false,
      resultsDone: false
    };
  }

  async onSearch(query) {
    this.setState({
      query: query,
      resultsDone: false
    });
    const mangaResults = await (await fetch(`http://localhost:80/search?input=${query}`)).json();
    this.setState({
      mangaResults: mangaResults,
      resultsDone: true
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
    if (!this.state.resultsDone && this.state.mangaResults === 0) {
      return 'Loading...';
    }

    if (this.state.mangaResults.length === 0) {
      return 'No manga found';
    }

    if (this.state.mangaResults.length === 1) {
      return '1 result';
    }

    return this.state.mangaResults.length + ' results';
  }

  getSite(name) {
    switch (name) {
      case 'viz':
        return {
          url: 'https://www.viz.com/',
          urlpart2: ''
        }
      case 'inky':
        return {
          url: 'https://www.nintendo.com/games/detail/inkypen-switch/',
          urlpart2: ''
        }
      case 'crunchy':
        return {
          url: 'https://www.crunchyroll.com/comics/manga/',
          urlpart2: '/volumes'
        }
      default:
        break;
    }
  }

  render() {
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
                const site = this.getSite(manga.site);
                const slug = manga.title.toLowerCase().replaceAll(' ', '-');
                return (
                  <div className='card' key={manga.title + manga.site}>
                      <div className='card-content'>
                        <span>{manga.title}</span>
                        <div className='wheretoview'>
                            <a href={site.url + manga.title.toLowerCase().replaceAll(' ', '-')}>
                              <img src={'https://ik.imagekit.io/david/manga/logos/' + manga.site + '.png'} alt={manga.site + ' icon'}/>
                            </a>
                        </div>
                        <br/>
                        <a className='mal-info' href={'https://manga.ohlookitsderpy.workers.dev/mal/' + slug}>MyAnimeList</a>
                      </div>
                  </div>
                )
              })}
            </> : <>
              <h2 className='subtitle'>Random Manga</h2>
              <div className='recommended-row'>
                {this.state.random.length > 0 ? this.state.random.map(manga => {
                  const site = this.getSite(manga.site);
                  const slug = manga.title.toLowerCase().replaceAll(' ', '-');
                  return (
                    <div className='card' key={manga.title}>
                        <div className='card-content'>
                          <span>{manga.title}</span>
                          <div className='wheretoview'>
                            <a href={site.url + slug}>
                              <img src={'https://ik.imagekit.io/david/manga/logos/' + manga.site + '.png'} alt={manga.site + ' icon'}/>
                            </a>
                          </div>
                          <br/>
                          <a className='mal-info' href={'https://manga.ohlookitsderpy.workers.dev/mal/' + slug}>MyAnimeList</a>
                        </div>
                    </div>
                  )
                }) : <>
                   <div className='card'>
                     <div className='card-content'>
                       <span>Loading...</span>
                     </div>
                   </div>
                   <div className='card'>
                     <div className='card-content'>
                       <span>Loading...</span>
                     </div>
                   </div>
                   <div className='card'>
                     <div className='card-content'>
                       <span>Loading...</span>
                     </div>
                   </div>
                   <div className='card'>
                     <div className='card-content'>
                       <span>Loading...</span>
                     </div>
                   </div>
                </>}
              </div>
            </>}
          </div>
        </section>
        <Footer/>
      </>
    );
  }
}
