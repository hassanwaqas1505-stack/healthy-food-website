import React from 'react'
import './Services.css'

const Services = () => {
  return (
    <div className='services'>
      <h2>Our Culinary Journey and Services</h2>
      <p>Rooted in passion, we curate unforgettable dining experiences and offer 
        exceptional services, blending culinary artistry with warm hospitality. 
        Every dish tells a story,so every visit feels like more than just a meal.</p>
        <button>Explore</button>
        <div className='brand'>
        <div className='branches'>
        <i className="fa-solid fa-bowl-food"></i>
        <h2>CATERING</h2>
        <p>Delight your guests with our flavors and presentation</p>
        </div>
        <div className='branches'>
        <i className="fa-solid fa-clock"></i>
        <h2>FAST DELIVERY</h2>
        <p>We deliver your order promptly to your door</p>
        </div>
        <div className='branches'>
        <i className="fa-solid fa-cart-shopping"></i>
        <h2>ONLINE ORDERING</h2>
        <p>Explore menu & order with ease using our Online Ordering</p>
        </div>
        <div className='branches'>
        <i className="fa-solid fa-gift"></i>
        <h2>GIFT CARDS</h2>
        <p>Give the gift of exceptional dining with Foodi Gift Cards</p>
        </div>
        </div>
    </div>
  )
}

export default Services
