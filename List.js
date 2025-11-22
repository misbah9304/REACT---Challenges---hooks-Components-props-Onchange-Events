import React from 'react'

 const List = () => {
    const fruits = ["Apple", "Mango", "Banana"];

    const ListFruits = fruits.map((mappingVariable, index) => {
        return(
             <li key={index}>
            {mappingVariable }
        </li>
        )
       
    })

  return (
    <div>
        <ul>
            {ListFruits}
        </ul>
        
    </div>
  )
}

export default List;
