import {use, useState} from 'react'

function Form({searchValue, setSearchTypeState}) {
  return (
    <div>
        <form className="flex w-full p-2 border border-gray-300 rounded-md mb-4">
            <div>
                <input type="search" onChange={searchValue} className="w-full" placeholder="Search products..." />
            </div>
            <div>
              <select onChange={(e)=>setSearchTypeState(e.target.value)}>
                <option value="title">Title</option>
                <option value="category">Category</option>
              </select>
            </div>
        </form>
    </div>
  )
}

export default Form