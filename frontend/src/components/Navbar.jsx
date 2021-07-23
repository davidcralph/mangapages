/* eslint-disable jsx-a11y/anchor-is-valid */

export default function Navbar() {
  return (
    <div className='hero-head'>
      <nav className='navbar'>
        <div className='container'>
          <div className='navbar-brand'>
            <a className='navbar-item logo'>
              📖 Manga Pages
            </a>
            <span className='navbar-burger' data-target='navbarMenuHeroB'>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>
          <div id='navbarMenuHeroB' className='navbar-menu'>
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
              <a className='navbar-item'>
                <i className='fa fa-moon'/>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}