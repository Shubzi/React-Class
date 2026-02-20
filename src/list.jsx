import React from 'react'

const List = () => {
    const list = ['Apple', 'Banana', 'Orange', 'Mango']
    const items = ['Milk', 'Eggs', 'Bread', 'Butter']
  return (
    <Lists fruits={list} items={items} />
  )
}

export default List

const Lists = ({ fruits, items }) => {
    return(
       <div>
           <h2>This is a list</h2>
           <p>This is a list of fruits: {fruits.map((singleFruit =>{ return(<li>{singleFruit}</li>)}))} </p>
           <p>This is a list of items: {items.map((singleItem =>{ return(<li>{singleItem}</li>)}))} </p>
       </div>
    )
}