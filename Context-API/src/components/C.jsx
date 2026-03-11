import {useContext} from 'react'
import {CounterContext} from '../Contexts/CounterContext'
import {useTest} from "../store/TestStore.js"

function C() {
  //let x=useTest(state=>state.x)
 // let {x,incrementX,decrementX}=useTest()
 let x=useTest(state=>state.x)
 let incrementX=useTest(state=>state.incrementX)
  let {counter1,changeCounter1,counter2,changeCounter2}=useContext(CounterContext)  
  return (
     <div className='text-center shadow-2xl p-10'>
        <p className='text-3xl p-1'>C Component</p>
        <p className='text-xl p-2'>Counter Value: {counter1}</p>
        <button onClick={changeCounter1} className='bg-blue-500 m-2 p-2 text-white rounded-md'>Increment Counter</button>
        <p className='text-xl'>Counter Value: {counter2}</p>
        <button onClick={changeCounter2} className='bg-green-500 m-2 p-2 text-white rounded-md'>Increment Counter 2</button>
         <p className='text-xl p-2'>X Value: {x}</p>
         <button onClick={incrementX} className='bg-amber-400 m-2 p-2 text-white rounded-md'>Increment X</button>
    </div>
  )
}

export default C