import getSiteURL from '../modules/getSiteURL';
import * as Constants from '../modules/constants';

export default function RandomManga(props) {
  return (
    <>
      <h2 className='subtitle'>Random Manga</h2>
      <div className='recommended-row'>
        {props.data.length > 0 ? props.data.map(manga => {
          const site = getSiteURL(manga.site);
          const slug = manga.title.toLowerCase().replaceAll(' ', '-');
          return (
            <div className='card' key={manga.title}>
              <div className='card-content'>
                <span>{manga.title}</span>
                <div className='wheretoview'>
                  <a href={site.url + slug} target='_blank' rel='noopener noreferrer'>
                    <img src={Constants.CDN_URL + '/logos/' + manga.site + '.png'} alt={manga.site + ' icon'}/>
                  </a>
                </div>
                <br/>
                <a className='mal-info' href={Constants.MAL_URL + '/mal/' + slug} target='_blank' rel='noopener noreferrer'>MyAnimeList</a>
              </div>
            </div>
          );
        }) : 
        <>
          {/* todo: use skeleton or something cleaner than just loading text */}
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
    </>
  );
}
