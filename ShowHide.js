import React, { useState } from 'react'

const ShowHide = () => {

    
    const [Data, setData] = useState('Click me!')
    function handleClick() {
        if (Data == 'Click me!') {
            setData('Hello World')
        }
        else{
            setData('Click me!')
        }
            
        


    }


    return (
        <div>
            <button onClick={handleClick}>{Data}</button>
        </div>
    )
}

export default ShowHide;
