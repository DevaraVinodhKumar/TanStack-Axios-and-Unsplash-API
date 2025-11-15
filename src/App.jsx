import React from 'react'
import { ThemeToggle } from './Components/ThemeToggle'
import { SearchForm } from './Components/SearchForm'
import { Gallery } from './Components/Gallery'

const App = () => {
  return (
    <div>
      <ThemeToggle/>
      <SearchForm/>
      <Gallery/>
    </div>
  )
}

export default App