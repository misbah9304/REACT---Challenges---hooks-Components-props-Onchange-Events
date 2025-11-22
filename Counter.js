import React, {useState} from 'react'

 const Counter = () => {
    const [Counter, setCounter] = useState(0)
        let i = 0
    const Increment = () => {
       if (Counter < 12){
        setCounter(Counter + 1)
        
       }
    }
    const Decrement = () => {
       if (Counter > 0){
        setCounter(Counter - 1)
        
       }
    }

    return (
        <div>
            <h2>{Counter}</h2>
            <button onClick={Increment}>+</button>
            <button onClick={Decrement}>-</button>
        </div>
    )
}


export default Counter;