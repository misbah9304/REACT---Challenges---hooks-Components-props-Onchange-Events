import React from 'react'
import Counter from './Component/Counter.js'
import ShowHide from './Component/ShowHide.js'
import List from './Component/List.js'
import  Input  from './Component/Input.js'


const  App = () => {
  return (
    <div>
      <h1>Counter App</h1>
      <Counter/>
      <hr/>
      <ShowHide/>
      <hr/>
      <List/>
      <hr/>
      <Input/>
    </div>
  )
}

export default App;