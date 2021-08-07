import getSiteURL from '../modules/getSiteURL';
import * as Constants from '../modules/constants';

export default function MangaResults(props) {
  const resultsText = () => {
    if (!props.done && props.data === 0) {
      return 'Loading...';
    }
    
    if (props.data === 0) {
      return 'No manga found';
    }
    
    if (props.data === 1) {
      return '1 result';
    }
    
    return props.data.length + ' results';
  }
    
  return (
    <>
      <h2 className='subtitle'>{resultsText()}</h2>
      {props.data.map(manga => {
        const site = getSiteURL(manga.site);
        const slug = manga.title.toLowerCase().replaceAll(' ', '-');
        console.log(manga.site);
        return (
          <div className='card' key={manga.title + manga.site}>
            <div className='card-content'>
              <span>{manga.title}</span>
              <div className='wheretoview'>
                <a href={site.url + manga.title.toLowerCase().replaceAll(' ', '-')} target='_blank' rel='noopener noreferrer'>
                  <img src={Constants.CDN_URL + '/logos/' + manga.site + '.png'} alt={manga.site + ' icon'}/>
                </a>
              </div>
              <br/>
              <a className='mal-info' href={Constants.MAL_URL + slug} target='_blank' rel='noopener noreferrer'>MyAnimeList</a>
            </div>
          </div>
        );
      })}
    </>
  );
}
