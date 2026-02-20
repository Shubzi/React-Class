const Booklist = ()=>{
    return <>
    <h1>Book List Component</h1>
        <Book1 />
        <Book2 />
        <Book3 />
    </>
}
const Book1 = () => {
        return (
            <div>
                <h2>Lekki Headmaster</h2>
                <p>Alabi Garba</p>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam, tempore.</p>
            </div>
        )
    } 
const Book2 = () => {
        return (
            <div>
                <h2>Things Fall Apart</h2>
                <p>Chinua Achebe</p>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam, tempore.</p>
            </div>
        )
    }
const Book3 = () => {
        return (
            <div>
                <h2>Half of a Yellow Sun</h2>
                <p>Chimamanda Ngozi Adichie</p>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam, tempore.</p>
            </div>
        )
    }
export default Booklist