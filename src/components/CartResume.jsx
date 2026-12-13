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
    <div className='w-full bg-white shadow-lg py-2 rounded-md'>
      <h2 className='flex justify-between items-center text-sm font-bold text-gray-950 border-b border-gray-300 py-3 px-4 mb-2'>
        Resumen de Compra.
        <IoCartOutline size={24} />
      </h2>
      <div className='flex flex-col px-4 pb-4'>
        {
          cart.length > 0 ? (
            <div className='flex flex-col'>
              <table className='mb-2'>
                <thead>
                  <tr className='text-gray-700 text-xs font-bold text-left'>
                    <th>Cant.</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th className='text-right'>Total</th>
                  </tr>
                </thead>
                <tbody className='text-gray-950 text-xs font-semibold text-left'>
                  {
                    cart.map( (product)=> (
                      <tr key={product._id} className='hover:bg-gray-100'>
                        <td>{product.toSell}</td>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td className='text-right'>${ (product.toSell * product.price).toFixed(2) }</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
              <div className='flex justify-between items-center text-xs font-medium text-gray-700 border-t border-b border-gray-300 py-1.5 px-4'>
                <div>Total de productos</div><div>{getTotalProducts}</div>
              </div>
              <div className='flex justify-between items-center text-xs font-medium text-gray-700 border-b border-gray-300 py-1.5 px-4'>
                <div>Subtotal</div><div>${ calculateSubTotal.toFixed(2) }</div>
              </div>
              <div className='flex justify-between items-center text-xs font-medium text-gray-700 border-b border-gray-300 py-1.5 px-4'>
                <div>Iva (16%)</div><div>${ calculateIva(calculateSubTotal).toFixed(2) }</div>
              </div>
              <div className='flex justify-between items-center text-xs font-medium text-gray-700 py-1.5 px-4'>
                <div>Total</div><div>${ calculateTotal.toFixed(2) }</div>
              </div>
              <div className='flex justify-end mt-3'>
                <Tooltip title="Confirmar pedido" placement='right-end'>
                  <button onClick={confirmOrder}
                    className='bg-white hover:bg-blue-50 border-2 border-blue-500 text-amber-500 font-semibold text-sm px-4 py-1.5 rounded-md flex items-center gap-2'>
                    Confirmar <GiConfirmed size={18} />
                  </button>
                </Tooltip>
              </div>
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

export default CartResume
