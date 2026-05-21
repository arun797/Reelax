import './Header.css'

import {FaBars} from 'react-icons/fa'

const Header = () => {
  return (
    <header className="header">
      <input
        type="search"
        placeholder="Find influencers to collaborate with"
        className="search-input"
      />

      <div className="header-right">
        <button className="upload-btn">
          Upload
        </button>

        <button className="campaign-btn">
          + Create Campaign
        </button>

        <FaBars className="menu-icon" />
      </div>
    </header>
  )
}

export default Header