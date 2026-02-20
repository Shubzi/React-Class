import React, {useState} from 'react'

const Form = () => {
    const [firstName, setFirstname] = useState ('')
    const [lastName, setLastname] = useState ('')
    const [email, setEmail] = useState ('')
    const [phone, setPhone] = useState ('')
    const [people, setPeople] = useState ([])

    const addPeople = (e)=> {
        e.preventDefault()
        // const newPerson = {firstName:firstName, lastName:lastName, email:email, phone:phone}
        const newPerson = {firstName, lastName, email, phone}
        setPeople([...people, newPerson])
        setFirstname('')
        setLastname('')
        setEmail('')
        setPhone('')
    }
  return (
    <>
        <form action="" onSubmit={addPeople}>
        <div>
            <label htmlFor="">First Name</label>
            <input type="text" value={firstName} onChange={(e) => setFirstname(e.target.value)}/>
        </div>
                        
        <div>
            <label htmlFor="">Last Name</label>
            <input type="text" value={lastName} onChange={(e) => setLastname(e.target.value)}/>
        </div>

        <div>
            <label htmlFor="">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        </div>

        <div>
            <label htmlFor="">Phone Number</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}/>
        </div>
        
        <div>
            <input type="submit" value='Add User' onClick={addPeople}/>
        </div>
    </form>

    <section>
        {people.length === 0 ? 'No Users found' : people.map((person, index) => {
            return (
                <div key={index}>
                    <p>First Name:{person.firstName}</p>
                    <p>Last Name:{person.lastName}</p>
                    <p>Email:{person.email}</p>
                    <p>Phone Number:{person.phone}</p>
                </div>
            )
        })}
    </section>
    </>
  )
}

export default Form