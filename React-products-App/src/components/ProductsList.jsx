import { useEffect, useState } from 'react'
import {useNavigate} from 'react-router'
import Form from './Form'

function ProductsList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTypeState, setSearchTypeState] = useState("title")

  const navigate= useNavigate()

  const gotoProduct=(productObj)=>{
        navigate('/product',{state:{product:productObj}})
  }

  useEffect(() => {
    setLoading(true)

    async function getProducts() {
      try {
        const res = await fetch('https://fakestoreapi.com/products')

        if (res.status === 200) {
          const productsData = await res.json()
          setProducts(productsData)
        } else {
          throw new Error("Failed to fetch products")
        }

      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    getProducts()
  }, [])

  if (loading) {
    return (
      <p className='text-center text-2xl text-blue-500 mt-10'>
        Loading products...
      </p>
    )
  }

  if (error) {
    return (
      <p className='text-center text-2xl text-red-500 mt-10'>
        {error.message}
      </p>
    )
  }

  const searchValue=(e)=>{
   const searchTerm= e.target.value.toLowerCase()

   const filteredProducts= products.filter((productObj)=>{
    if(searchTypeState==='title'){
      return productObj.title.toLowerCase().includes(searchTerm)
    }else{
      return productObj.category.toLowerCase().includes(searchTerm)
    }
   })

   setProducts(filteredProducts)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* Search Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <Form 
          searchValue={searchValue}
          setSearchTypeState={setSearchTypeState}
        />
      </div>

      {/* Products Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>

        {products.map((productObj) => (
          <div
            key={productObj.id}
            className='bg-white shadow-md hover:shadow-xl transition duration-300 p-6 rounded-xl cursor-pointer'
            onClick={()=>gotoProduct(productObj)}
          >
            <img
              src={productObj.image}
              className='h-40 object-contain block mx-auto mb-4'
              alt={productObj.title}
            />

            <p className="text-sm font-medium text-gray-700 line-clamp-2">
              {productObj.title}
            </p>

            <p className="text-blue-600 font-semibold mt-2">
              ${productObj.price}
            </p>
          </div>
        ))}

      </div>
    </div>
  )
}

export default ProductsList