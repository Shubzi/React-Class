import React from 'react'
import './roomlist.css'

const RoomList = () => {
  const rooms = [
    {image: 'https://winn-hotel.vercel.app/_next/image?url=https%3A%2F%2Fftdxflkcjyiawkvbdgmx.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Frooms%2F%2Fbed-1839183_1280.jpg&w=1920&q=75', make: 'PenthHouse', room: 'penthouse', price: '$1200 per night'},
    {image: 'https://winn-hotel.vercel.app/_next/image?url=https%3A%2F%2Fftdxflkcjyiawkvbdgmx.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Frooms%2F%2Fbed-1839183_1280.jpg&w=1920&q=75', make: 'Deluxe-01', room: 'Deluxe', price: '$200 per night'},
    {image: 'https://winn-hotel.vercel.app/_next/image?url=https%3A%2F%2Fftdxflkcjyiawkvbdgmx.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Frooms%2F%2Fbed-1839183_1280.jpg&w=1920&q=75', make: 'Honeymoon suite-01', room: 'Honeymoon', price: '$700 per night'},
    {image: 'https://winn-hotel.vercel.app/_next/image?url=https%3A%2F%2Fftdxflkcjyiawkvbdgmx.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Frooms%2F%2Fbed-1839183_1280.jpg&w=1920&q=75', make: 'Emerald-01', room: 'Standard', price: '$100 per night'},
  ]

 
  
  return (
    <section>
        <h2>Our Rooms:</h2>
    <div className='box'>
        {
        rooms.map(function(room){
            return <div className='single-box'>
            <img src={room.image} alt={room.make} />
            <p><span>{room.make.toUpperCase()}</span></p>
            <p><span>{room.room}</span></p>
            <p><span>{room.price}</span></p>
        </div>
        })
    }
    </div>
    </section>
  )
}

export default RoomList