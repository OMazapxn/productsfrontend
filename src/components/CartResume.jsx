import { IoCartOutline } from 'react-icons/io5';
import { GiConfirmed } from 'react-icons/gi';
import { useProducts } from '../context/UseProductContext';
import Tooltip from '@mui/material/Tooltip';

function CartResume( ) {
  const { cart, getTotalProducts, calculateSubTotal, calculateIva, calculateTotal, updateStepOrder } = useProducts();

  //Avanza al paso de dirección
  const confirmOrder = ()=>{
    updateStepOrder(2);
  };

  return (
    <div className='top-0 left-0 w-full h-full bg-white/10 flex justify-center items-center m-3 p-3'>
      <div className='w-[80%] bg-white shadow-lg py-2 rounded-md'>
        <h2 className='flex justify-between items-center text-sm font-bold text-gray-950 border-b border-gray-300 py-3 px-4 mb-4'>
          Resumen de compra.
          <IoCartOutline size={30} />
        </h2>
        <div className='flex flex-col px-4 pb-4'>
          {
            cart.length > 0 ? (
              <div className='flex flex-col px-4 pb-4'>
                <table>
                  <thead>
                    <tr className='text-gray-700 text-xs font-bold py-1 px-1 text-left'>
                      <th>Cant.</th>
                      <th>Nombre</th>
                      <th>Precio</th>
                      <th className='text-right'>Total</th>
                    </tr>
                  </thead>
                  <tbody className='text-gray-950 text-xs font-semibold py-1 px-1 text-left'>
                    {
                      cart.map( (product)=> (
                        <tr key={product._id} className='hover:bg-gray-100'>
                          <td>{product.toSell}</td>
                          <td>{product.name}</td>
                          <td>{product.price}</td>
                          <td className='text-right'>{ (product.toSell * product.price).toFixed(2) }</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
                <div className='border-t border-gray-300 flex justify-between items-center px-4 pt-2'>
                  <div className='flex justify-between items-center text-sm font-medium text-gray-700'>Total de productos</div>
                  <div className='flex justify-between items-center text-sm font-medium text-gray-700'>{getTotalProducts}</div>
                </div>
                <div className='flex justify-between items-center text-sm font-medium text-gray-700 px-4'>
                  <div>Subtotal</div><div>{ calculateSubTotal.toFixed(2) }</div>
                </div>
                <div className='flex justify-between items-center text-sm font-medium text-gray-700 px-4'>
                  <div>IVA (16%)</div><div>{ calculateIva(calculateSubTotal).toFixed(2) }</div>
                </div>
                <div className='flex justify-between items-center text-sm font-medium text-gray-700 px-4'>
                  <div>Total</div><div>{ calculateTotal.toFixed(2) }</div>
                </div>
                <Tooltip title="Confirmar pedido" placement='right-end'>
                  <button onClick={confirmOrder}
                    className='bg-green-600 text-white px-3 py-2 rounded-md mt-2 flex items-center gap-2'>
                    Confirmar <GiConfirmed size={20} />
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
    </div>
  )
}

export default CartResume
