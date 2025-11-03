import { useState, useEffect } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import Facilities from './pages/Facilities'
import Contact from './pages/Contact'

import Footer from './components/Footer'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [authModal, setAuthModal] = useState({ isOpen: false, type: 'signin' })

  const openAuthModal = (type) => {
    setAuthModal({ isOpen: true, type })
  }

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, type: 'signin' })
  }

  const switchAuthModal = (type) => {
    setAuthModal({ isOpen: true, type })
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'rooms':
        return <Rooms />
      case 'facilities':
        return <Facilities />
      case 'contact':
        return <Contact />
      default:
        return <Home />
    }
  }

  return (
    <div className="App">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        openAuthModal={openAuthModal}
      />
      
      <main>
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />

      {authModal.isOpen && (
        <AuthModal
          type={authModal.type}
          onClose={closeAuthModal}
          onSwitch={switchAuthModal}
        />
      )}
    </div>
  )
}

export default App