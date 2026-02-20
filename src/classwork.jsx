import React from 'react'

function Classwork() {
    const names = ['David', 'James', 'NeoSyntax', 'Sucess', 'Victory'];

    if (names.length === 0) {
        return <p>No names available</p>;
    } else {
        return <div>
            <h2>Names List</h2>
            <ul>
                {names.map(function(element){return <li>{element}</li>;})}
            </ul>
            <ul>{names.map((name, index)=><li key={index}>{name}</li>)}</ul>
        </div>
        
    }
}

export default Classwork