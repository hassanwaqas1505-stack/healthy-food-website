import React from 'react'
import "./Header.css"
import image from '../../assets/image 2.png'
import child1 from '../../assets/child 1.png'
import child2 from '../../assets/child 2.png'
import child3 from '../../assets/child 3.png'
import child4 from '../../assets/child 4.png'

const Header = () => {
  return (
    <div className='header'>
      <img src={image} className='image' />
      <h1>Dive into Delights <br /> Of Delectible Food</h1>
      <p>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
      <button>Order Now</button>
      <div className='categories'>
        <h1>Popular Categories</h1>
        <div className='parent'>
          <div className='child'>
            <img src={child1} />
            <h3>Greek Salad</h3>
            <p>(20 dishes)</p>
          </div>
          <div className='child'>
            <img src={child2} />
            <h3>Garden Salad</h3>
            <p>(30 dishes)</p>
          </div>
          <div className='child'>
            <img src={child3} />
            <h3>Fruit Salad</h3>
            <p>(80 dishes)</p>
          </div>
          <div className='child'>
            <img src={child4} />
            <h3>Vegetable Salad</h3>
            <p> (70 dishes) </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header