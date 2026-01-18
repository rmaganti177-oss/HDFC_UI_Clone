import React from 'react'
import Navabr from './components/Navabr'
import SecondNavbar from './components/SecondNavbar'
import Home from './components/Home'
import SearchBar from './components/SearchBar'

const LandingPage = () => {
  return (
    <div>
        <Navabr/>
        <SecondNavbar/>
        <Home/>
        <SearchBar/>
    </div>
  )
}

export default LandingPage