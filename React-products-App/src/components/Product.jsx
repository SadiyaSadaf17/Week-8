import React from 'react'
import {useLocation} from 'react-router'

function Product() {
    //read state send by the useNavigate() hook
  const {state}= useLocation()
  console.log(state.product)
  

  return (
    <div className='flex  flex-col justify-between  sm:flex-row mt-14'>
        <div className='w-2/5 '>
            <img src={state?.product?.image} className="w-96 " alt="" />
        </div>
         <div className='w-3/5 p-10'>
         <p className='text-4xl mb-10'>{state?.product?.title}</p>
         <p className='text-2xl mb-10'>{state?.product?.description}</p>
            <p className='text-3xl mb-10'>{state?.product?.price}</p>
            <p className='text-4xl mb-10'>{state?.product?.category}</p>
         </div>
    </div>
  )
}

export default Product