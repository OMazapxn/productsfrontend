import { Link } from 'react-router';
import { useProducts } from '../context/UseProductContext';
import { useAuth } from '../context/UseAuthContext';
import { IoTrashBinSharp, IoCreateSharp, IoBagAddSharp } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';

function ProductCard({product}) {
  const { deleteProduct, addToCart } = useProducts();
  const { isAdmin } = useAuth();

  return (
    <div className='bg-zinc-800 max-w-md w-full p-5 rounded-md my-2'>
      {
        isAdmin ? (
          <div className='flex gap-x-2 items-center justify-end border-b border-zinc-600 pb-2'>
            <Tooltip title="Eliminar producto">
              <button onClick={ ()=> deleteProduct(product._id) }
                className='bg-red-500 text-white px-2 py-1 rounded-sm'>
                <IoTrashBinSharp />
              </button>
            </Tooltip>
            <Tooltip title="Editar producto">
              <Link to={`/products/${product._id}`}
                className='bg-green-600 text-white px-2 py-1 rounded-sm'>
                <IoCreateSharp />
              </Link>
            </Tooltip>
          </div>
        ) : (
          <div className='flex gap-x-2 items-center justify-end border-b border-zinc-600 pb-2'>
            <button onClick={ ()=> addToCart(product) }
              className='bg-yellow-500 text-white px-2 py-1 rounded-sm'>
              <IoBagAddSharp />
            </button>
          </div>
        )
      }
      <div className='flex justify-center'>
        <img
          src={product.image}
          alt="Imagen de producto"
          width={200}
          height={200}
          className="max-h-50 object-contain flex my-2 py-2"
        />
      </div>
      <div className='text-white'>
        <h2 className='text-xl font-bold'>{product.name}</h2>
        <p>Precio: {product.price}</p>
        <p>Cantidad: {product.quantity}</p>
      </div>
    </div>
  )
}

export default ProductCard
