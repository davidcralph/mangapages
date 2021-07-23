/* eslint-disable jsx-a11y/anchor-is-valid */

export default function Navbar() {

  if (window.matchMedia('(prefers-color-scheme: dark)').matches || localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }

  const changeTheme = () => {
    document.body.classList.toggle('dark');
    const themeicon = document.getElementById('themeicon');
    if (themeicon.classList.contains('fa-moon')) {
      themeicon.classList.remove('fa-moon');
      themeicon.classList.add('fa-sun');
      localStorage.setItem('theme', 'light');
    } else {
      themeicon.classList.remove('fa-sun');
      themeicon.classList.add('fa-moon');
      localStorage.setItem('theme', 'dark');
    }
  }

  return (
    <div className='hero-head'>
      <nav className='navbar'>
        <div className='container'>
          <div className='navbar-brand'>
            <a className='navbar-item logo'>
              📖 Manga Pages
            </a>
            <span className='navbar-burger' data-target='navbarmobile'>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>
          <div id='navbarmobile' className='navbar-menu'>
            <div className='navbar-end'>
              <a className='navbar-item'>
                Home
              </a>
              <a className='navbar-item'>
                About
              </a>
              <a className='navbar-item'>
                Docs
              </a>
              <a className='navbar-item'>
                GitHub
              </a>
              <a className='navbar-item' onClick={() => changeTheme()}>
                <i className='fa fa-moon' id='themeicon'/>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}