import { useProducts } from '../context/UseProductContext';
import { useNavigate } from 'react-router';
import { IoTrashBinOutline, IoBagCheckOutline } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';

function Cart() {
  const { cart, incProduct, decProduct, removeProduct, calculateSubTotal, calculateIva, calculateTotal, getTotalProducts, updateStepOrder } = useProducts();
  const navigate = useNavigate();

  return (
    <div className='flex flex-col m-3 p-3'>
      <div className='flex justify-between items-center'>
        <h2 className='text-xl font-bold'>Carrito de compras</h2>
      </div>
      <div className='flex flex-col px-4 pb-4'>
        {
          cart.length > 0 ? (
            <div className='flex flex-col px-4 pb-4'>
              <table>
                <thead>
                  <tr className='text-xs font-bold py-1 px-1 text-left'>
                    <th>Cant.</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th className='text-right'>Total</th>
                    <th>Opc.</th>
                  </tr>
                </thead>
                <tbody className='text-xs font-semibold py-1 px-1 text-left'>
                  {
                    cart.map( (product)=> (
                      <tr key={product._id} className='hover:bg-zinc-700'>
                        <td>
                          <span onClick={ ()=> decProduct(product._id) } className='cursor-pointer px-1'>-</span>
                          {product.toSell}
                          <span onClick={ ()=> incProduct(product._id) } className='cursor-pointer px-1'>+</span>
                        </td>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td className='text-right'>{ (product.toSell * product.price).toFixed(2) }</td>
                        <td>
                          <IoTrashBinOutline onClick={ ()=> removeProduct(product._id) } className='cursor-pointer' />
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
              <div className='border-t border-gray-300 flex justify-between items-center px-4 pt-2'>
                <div className='flex justify-between items-center text-sm font-medium'>Total de productos</div>
                <div className='flex justify-between items-center text-sm font-medium'>{getTotalProducts}</div>
              </div>
              <div className='flex justify-between items-center text-sm font-medium px-4'>
                <div>Subtotal</div>
                <div>{ calculateSubTotal.toFixed(2) }</div>
              </div>
              <div className='flex justify-between items-center text-sm font-medium px-4'>
                <div>IVA (16%)</div>
                <div>{ calculateIva(calculateSubTotal).toFixed(2) }</div>
              </div>
              <div className='flex justify-between items-center text-sm font-medium px-4'>
                <div>Total</div>
                <div>{ calculateTotal.toFixed(2) }</div>
              </div>
              <Tooltip title="Procesar la venta" placement='right-end'>
                <button onClick={ ()=> { updateStepOrder(1); navigate('/sale'); } }
                  className='bg-green-600 text-white px-3 py-2 rounded-md mt-2 flex items-center gap-2'>
                  Procesar <IoBagCheckOutline size={20} />
                </button>
              </Tooltip>
            </div>
          ) : (
            <div>
              <p className='text-center text-green-700'>El carrito está vacío, agregue productos para poder procesar la orden</p>
            </div>
          )
        }
      </div>
    </div>
  )
}

export default Cart
