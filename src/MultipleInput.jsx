import React, { useState } from 'react'

const MultipleInput = () => {
    const [list, setList] = useState([])
    const [formContent, setFormContent] = useState({
        firstName: '',
        lastName: '', 
        email: '',
        phone: '',                        
        age: '',
    }
    
)
  const handleInput = (e) => {
            //Object Destructuring
            const {name, value} = e.target
        setFormContent((prev)=>({
            ...prev,
            // [e.target.name]: e.target.value
            [name]: value
        }
    ));
    }

    const handleadd = (e)=>{
        e.preventDefault()
        setList([...list, formContent])
    }

  return (
    <>
        <form action="" onSubmit={handleadd}>
            <div>
                <label htmlFor="">FirstName</label>
                <input type="text" name='firstName' value={formContent.firstName} onChange={(e)=>handleInput(e)}/>
            </div>
             <div>
                <label htmlFor="">LastName</label>
                <input type="text" name='lastName' value={formContent.lastName} onChange={(e)=>handleInput(e)}/>
            </div>
             <div>
                <label htmlFor="">Email</label>
                <input type="text" name='email' value={formContent.email} onChange={(e)=>handleInput(e)}/>
            </div>
             <div>
                <label htmlFor="">Phone</label>
                <input type="text" name='phone' value={formContent.phone} onChange={(e)=>handleInput(e)}/>
            </div>
             <div>
                <label htmlFor="">Age</label>
                <input type="text" name='age' value={formContent.age} onChange={(e)=>handleInput(e)}/>
            </div>
            <input type="Submit" value = "Add" />
        </form>
        <div>
                {
                    list.map((person)=>{
                        const {firstName,lastName, email, phone, age}= person
                        return(
                            <div>
                                <p>{firstName}</p>
                                <p>{lastName}</p>
                                <p>{email}</p>
                                <p>{phone}</p>
                                <p>{age}</p>
                            </div>
                        )
                    })
                }
        </div>
    </>
  )
}

export default MultipleInput