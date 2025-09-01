import React from 'react'

const ProductList = ({products,addCart}) => {
   console.log(products)
  return (
    <div className='card h-100'>
        <div className='card-header bg-info text-white'>
            <h4>Productos Disponibles</h4>
        </div>
        <div className='card-body'>
            {products.map((product)=>(
                <div className='card mb-3' key={product.id}>
                    <h5>{product.name}</h5>
                    <h5>{product.price}</h5>
                    <button onClick={()=> addCart(product)} className='btn btn-success'>Agregar</button>
                </div>
            ))}
        </div>
    </div>
  )
}

export default ProductList
