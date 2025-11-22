import React, {useState} from 'react'


 const Input = () => {
    const [TypedText, setTypedText] = useState('')
  return (

    <form>
        <input placeholder='Enter Name' name='Name' onChange={(e) => {setTypedText(e.target.value)}}></input>
        <h1>you typed: {TypedText}</h1>
    </form>
  )
}

export default Input;