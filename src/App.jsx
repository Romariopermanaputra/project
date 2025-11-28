import React from 'react'
import Profile from './components/Profile'
import Skills from './components/Skills'
import Experiences from './components/Experiences'

export default function App(){
  return (
    <div className="app">
      <header className="app-header">
        <h1>MY PORTOFOLIO</h1>
      </header>

      <main className="main">
        <Profile />
        <Skills />
        <Experiences />
      </main>

      <footer className="footer">
        <p></p>
      </footer>
    </div>
  )
}
