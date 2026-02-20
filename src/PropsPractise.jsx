import React from 'react'

const PropsPractise = () => {
    const fName = "John";
    const lname = "Peter"
  return (
    <Welcome personName ={fName}  lastName={lname}/>
  )
}

export default PropsPractise

const Welcome = (props) => {
    return(
        <p>Hello Welcome To Our Hub, {`${props.personName} ${props.lastName}`}.</p>
    )
}

// Object DESTRUCTURING

// const person = {
//     occupation:"Software Engineer",
//     age:32,
//     Gender: "female"
// }

// const{ ocupation, age, Gender} = person