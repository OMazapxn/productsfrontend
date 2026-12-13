import { useProducts } from '../context/UseProductContext';
import { useNavigate } from 'react-router';
import { IoTrashBinOutline, IoBagCheckOutline, IoCartOutline } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';

function Cart() {
  const { cart, incProduct, decProduct, removeProduct, calculateSubTotal, calculateIva, calculateTotal, getTotalProducts, updateStepOrder } = useProducts();
  const navigate = useNavigate();

  const isEmpty = cart.length === 0;
  const rowClass = 'flex justify-between items-center text-xs font-medium text-gray-700 border-b border-gray-300 py-1.5 px-3';

  return (
    <div className='w-full max-w-md mx-auto my-4 bg-zinc-800 p-3 rounded-md'>
      <div className='bg-white shadow-lg rounded-md text-gray-950'>
        <h2 className='flex justify-between items-center text-sm font-bold border-b border-gray-300 py-3 px-3'>
          Carrito de Compras.
          <IoCartOutline size={24} />
        </h2>

        {
          isEmpty ? (
            <p className='text-center text-green-700 text-sm py-5 border-b border-gray-300'>El carrito está vacío</p>
          ) : (
            <div className='px-3 py-3 border-b border-gray-300'>
              <table className='w-full'>
                <thead>
                  <tr className='text-[11px] font-bold text-left'>
                    <th className='pb-1'>Cant.</th>
                    <th className='pb-1'>Nombre</th>
                    <th className='pb-1'>Precio</th>
                    <th className='pb-1 text-right'>Total</th>
                    <th className='pb-1 text-center'>Opc.</th>
                  </tr>
                </thead>
                <tbody className='text-xs font-semibold text-left'>
                  {
                    cart.map( (product)=> (
                      <tr key={product._id} className='hover:bg-gray-100'>
                        <td className='py-1.5'>
                          <span onClick={ ()=> decProduct(product._id) } className='cursor-pointer px-1 text-red-500 font-bold'>-</span>
                          {product.toSell}
                          <span onClick={ ()=> incProduct(product._id) } className='cursor-pointer px-1 text-green-500 font-bold'>+</span>
                        </td>
                        <td className='py-1.5'>{product.name}</td>
                        <td className='py-1.5'>{product.price}</td>
                        <td className='py-1.5 text-right'>{ (product.toSell * product.price).toFixed(2) }</td>
                        <td className='py-1.5'>
                          <Tooltip title="Quitar del carrito">
                            <span className='flex justify-center'>
                              <IoTrashBinOutline onClick={ ()=> removeProduct(product._id) } className='cursor-pointer text-amber-500' />
                            </span>
                          </Tooltip>
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          )
        }

        <div className={rowClass}>
          <div>Total de productos</div><div>{getTotalProducts}</div>
        </div>
        <div className={rowClass}>
          <div>Subtotal</div><div>${ calculateSubTotal.toFixed(2) }</div>
        </div>
        <div className={rowClass}>
          <div>Iva (16%)</div><div>${ calculateIva(calculateSubTotal).toFixed(2) }</div>
        </div>
        <div className={rowClass}>
          <div>Total</div><div>${ calculateTotal.toFixed(2) }</div>
        </div>

        <div className='flex justify-end p-3'>
          <Tooltip title={ isEmpty ? '' : 'Procesar la venta' } placement='right-end'>
            <span>
              <button disabled={isEmpty}
                onClick={ ()=> { updateStepOrder(1); navigate('/sale'); } }
                className='bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-green-500'>
                Procesar <IoBagCheckOutline size={22} />
              </button>
            </span>
          </Tooltip>
        </div>
      </div>
    </div>
  )
}

export default Cart
