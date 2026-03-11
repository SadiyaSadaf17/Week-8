import {useContext,useEffect,useRef} from 'react'
import {CounterContext} from  '../Contexts/CounterContext'
import {UserContext} from '../Contexts/UserContext'


function A() {
  let inputRef=useRef(null)
  useEffect(()=>{
    inputRef.current.focus()
  },[])
  let {counter1,changeCounter1,counter2,changeCounter2}=useContext(CounterContext)
  let {user,changeUser}=useContext(UserContext)
  return (
    <div className='text-center shadow-2xl p-10'>
      <div>
        <p className='text-3xl p-1'>A Component</p>
        <p className='text-xl p-2'>Counter Value: {counter1}</p>
        <button onClick={changeCounter1} className='bg-blue-500 m-2 p-2 text-white rounded-md'>Increment Counter</button>
        <p className='text-xl'>Counter Value: {counter2}</p>
        <button onClick={changeCounter2} className='bg-green-500 m-2 p-2 text-white rounded-md'>Increment Counter 2</button>
        <input type="text" className='border-2' ref={inputRef} />
        </div>

        <div>
        <p className='text-3xl p-1'>User Component</p>
        <p className='text-xl p-2'>Name: {user.name}</p>
        <p className='text-xl p-2'>Age: {user.age}</p>
        <p className='text-xl p-2'>Email: {user.email}</p>
        <button onClick={changeUser} className='bg-purple-400 m-2 p-2 text-white rounded-md'>Change Age</button> 
        </div>
    </div>
  )
}

export default A