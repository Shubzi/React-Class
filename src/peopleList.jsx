const PeopleList = ()=>{
    return <>
        <h1>People List Component</h1>
        <Person1 />
        <Person2 />
        <Person3 />
    </>
}
const Person1 =()=>{
    return (
        <div>
            <h2>Olasubomi</h2>
            <p>Makanju</p>
            <p>20</p>
            <p>Developer</p>
        </div>
    )
}

const Person2 =()=>{
    return (
        <div>
            <h2>Esther</h2>
            <p>Afegbai</p>
            <p>15</p>
            <p>Freelancer</p>
        </div>
    )
}
const Person3 =()=>{
    return (
        <div>
            <h2>Olayinka</h2>
            <p>Makanju</p>
            <p>13</p>
            <p>Student</p>
        </div>
    )
}
export default PeopleList