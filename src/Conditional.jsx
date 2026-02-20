import React from 'react'

//IF/ELSE CONDITIONAL RENDERING

// const Conditional = () => {
//     const isLoggedIn = false;
//     if (isLoggedIn) {
//         return <p>SignOut</p>
//     } else {
//         return <p>SignIn/SignUp</p>
//     }
// }



// export default Conditional

//TERNARY OPERATOR CONDITIONAL RENDERING



// const Conditional = () => {
//     const isLoggedIn = true;
//     return (
//         <p>{isLoggedIn ? 'Welcome to My page' : 'Kindly Login'}</p>
//     )

// }
// export default Conditional


//Logical AND OPERATOR CONDITIONAL RENDERING

const Conditional = () => {
    const isLoggedIn = true;
    return (
        <div>
            {isLoggedIn && <p>Welcome to My page</p>}
        </div>
    )
}
export default Conditional

