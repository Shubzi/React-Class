import React from 'react'

const CarList = () => {
    const cars = [
        { make: 'Toyota', model: 'Camry', year: 2020 },
        { make: 'Honda', model: 'Accord', year: 2019 },
        { make: 'Ford', model: 'Mustang', year: 2021 },
    ]
  return (
    <section>
        <h2>Car List</h2>
    {
        cars.map(function(car){
            return <div>
            <p>Brand: <span>{car.make}</span></p>
            <p>Model: <span>{car.model}</span></p>
            <p>Year: <span>{car.year}</span></p>
        </div>
        })
    }
    </section>
  )
}

export default CarList

// import React from 'react'

// const CarList = () => {
//     const cars = ['Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan']
//     return (
//         <div>
//             {
//                 cars.map((singleCars)=>{
//                    return [<h4>{singleCars}</h4>] 
//                 })
//             }
//         </div>
//     )
// }
// export default CarList

