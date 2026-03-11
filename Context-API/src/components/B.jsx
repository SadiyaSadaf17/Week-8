import {useContext} from 'react'
import {CounterContext} from '../Contexts/CounterContext'
import {useTest} from "../store/TestStore.js"

function B() {
   const age=useTest(state=>state.age)
  let y=useTest(state=>state.y)
  let incrementYByValue=useTest(state=>state.incrementYByValue)
  let incrementY=useTest(state=>state.incrementY)
    let {counter1,changeCounter1,counter2,changeCounter2}=useContext(CounterContext)
  return (
    <div className='text-center shadow-2xl p-10'>
      <p className='text-3xl p-1'>B Component</p>
        <p className='text-xl p-2'>Counter Value: {counter1}</p>
        <button onClick={changeCounter1} className='bg-blue-500 m-2 p-2 text-white rounded-md'>Increment Counter</button>
        <p className='text-xl'>Counter Value: {counter2}</p>
        <button onClick={changeCounter2} className='bg-green-500 m-2 p-2 text-white rounded-md'>Increment Counter 2</button>
        <p className='text-xl p-2'>Y Value: {y}</p>
        <button onClick={incrementY} className='bg-amber-400 m-2 p-2 text-white rounded-md'>Increment Y</button>
        <button onClick={()=>incrementYByValue(100)} className='bg-pink-400 m-2 p-2 text-white rounded-md'>IncrementBy Value</button>
    </div>
  )
}

export default B