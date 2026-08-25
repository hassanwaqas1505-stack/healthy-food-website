import React from 'react'
import './Offers.css'

const Offers = () => {
    return (
        <div className="offers">
            <span className="offers-label">SPECIAL OFFERS</span>
            <h1>Grab Our Best  Deals Today</h1>
            <p>Enjoy delicious discounts on your favorite meals, crafted with fresh ingredients and served with love.</p>

            <div className="offers-grid">
                <div className="offer-card">
                    <span className="badge">25% OFF</span>
                    <h3>Weekend Combo</h3>
                    <p>Get 25% off on all combo meals every Saturday & Sunday.</p>
                    <button>Order Now</button>
                </div>

                <div className="offer-card">
                    <span className="badge">BUY 1 GET 1</span>
                    <h3>Burger Bonanza</h3>
                    <p>Buy one burger and get one absolutely free, every Friday.</p>
                    <button>Order Now</button>
                </div>

                <div className="offer-card">
                    <span className="badge">FLAT $10 OFF</span>
                    <h3>Family Feast</h3>
                    <p>Order above $50 and get a flat $10 discount on your bill.</p>
                    <button>Order Now</button>
                </div>
            </div>
        </div>
    )
}

export default Offers
