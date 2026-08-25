import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Header from './components/Header/Header'
import Menu from './components/Menu/Menu'
import Services from './components/Services/Services'
import Offers from './components/Offers/Offers'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />

      <section id="home">
        <Header />
      </section>

      <section id="menu">
        <Menu />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="offers">
        <Offers />
      </section>

      <Footer />
    </div>
  )
}

export default App