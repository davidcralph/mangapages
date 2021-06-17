import React, { useState } from 'react';

import manga from './viz.json';

import './index.css'

function App() {
  const [query, updateQuery] = useState('');

  let newArray = [];
  manga.forEach(item => {
    newArray.push(item.title)
  });

  const mangaResults = query ? newArray.filter(element => element.toLowerCase().includes(query.toLowerCase())): newArray.slice(-10)

  function onSearch({ currentTarget }) {
    updateQuery(currentTarget.value);
  }

  return (
    <>
      <div className="container">
        <h1>📖 Manga</h1>
        <form className="search">
          <label>Search</label>
          <input type="text" value={query} onChange={onSearch} />
        </form>
       <div class='results'>
         {mangaResults.map(manga => {
            return (
              <div class='result'>
                <h4>{manga}</h4>
              </div>
            )
          })}
       </div>
      </div>
    </>
  );
}

export default App;