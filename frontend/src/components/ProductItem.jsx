import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({id,image,author,name,price}) => {

    const {currency} = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>

        <div className='overflow-hidden'>
            <img className='hover:scale-110 transition ease-in-out w-48 h-64' src={image[0]} alt="" />
        </div>
        <p className='pt-3 pb-1 text-sm font-bold text-black'>{name}</p>
        <p className='pt-3 pb-1 text-sm text-gray-800'>{author}</p>
        <p className=' text-sm font-medium'>{currency}{price}</p>
    </Link>
  )
}

export default ProductItem
