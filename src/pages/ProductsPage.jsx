import { useEffect } from 'react';
import { useProducts } from '../context/UseProductContext';
import ProductCard from '../components/ProductCard';

function ProductsPage() {
  const { products, getProducts } = useProducts();

  useEffect(()=>{
    getProducts();
  }, [ ]);

  if (products.length === 0)
    return (<h1>No hay productos para listar</h1>)

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-2">
      {
        products.map( (product)=>(
          <ProductCard product={product} key={product._id} />
        ))
      }
    </div>
  )
}
export default ProductsPage
