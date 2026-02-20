import React from 'react'
import { people } from './bList'
import './Birthday.css'

const Birthday = () => {
    const [Wishlist, setBirthdays] = React.useState(people);
    const handleRemove = (id) => {
        setBirthdays  
    }
  return (
    <section>
        <Cards WishList={Wishlist}/>
    </section>
  )
}

export default Birthday

const Cards = (WishList) => {
    console.log(WishList);
    return(
        <section className='birthday-card' >
            <div id='cards'>
                <h3>Birthday WishList</h3>
            {WishList.WishList.map((person)=>{
                const {id, name, age, image, DOB, wishes} = person;
                return <div key={person.id} className='Single-Cards'> 
                    <img src={image} alt={name}/>
                    <h4>{name}</h4>
                    <p>{age}</p>
                    <p>{DOB}</p>
                    <p>{wishes}</p>  
                    <button>Remove</button>
                    </div>
            })}
        </div>
        </section>
    )

    
} 

