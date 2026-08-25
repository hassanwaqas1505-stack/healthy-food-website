import React from 'react'
import './Menu.css'
import dish1 from  '../../assets/dish1.png'
import dish2 from  '../../assets/dish2.png'
import dish3 from  '../../assets/dish3.png'

const Menu = () => {
    return (
        <div className='menu-bar'>
            <h1>Standout Dishes <br /> From Our Menu</h1>
            <div className='menu-dishes'>
                <div className='dish'>
                <img src={dish1} /> 
                <h3>Fatoush Salad</h3> 
                <p>$20</p>
                </div>
                <div className='dish'>
                <img src={dish2} /> 
                <h3>Vegetable salad</h3> 
                <p>$25</p>
                </div>
                <div className='dish'>
                <img src={dish3} /> 
                <h3>Egg Salad</h3> 
                <p>$40</p>
                </div>
            </div>
        </div>
    )
}

export default Menu
