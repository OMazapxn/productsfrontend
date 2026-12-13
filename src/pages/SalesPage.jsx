import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useProducts } from '../context/UseProductContext';
import { useOrders } from '../context/UseOrdersContext';
import CartResume from '../components/CartResume';
import AddAddress from '../components/AddAddress';
import AddPayment from '../components/AddPayment';

function SalesPage() {
  const { cart, stepOrder, initOrder, address, payment, clearCart } = useProducts();
  const { createOrder } = useOrders();
  const navigate = useNavigate();

  //Guardia para no crear la orden dos veces (doble clic)
  const isSending = useRef(false);

  //Pasos del pedido
  const steps = ['Resumen', 'Dirección', 'Pago', 'Confirmación'];

  //Solo al cargar el componente se inicializa el pedido
  useEffect( ()=>{
    initOrder();
  }, [ ]);

  //Arma el pedido final y lo envía al backend
  const finalizingSale = async () =>{
    if (isSending.current) return; //Ya se está enviando la orden
    isSending.current = true;

    //Armamos los datos del pago según el método elegido
    let paymentData;
    if (payment.paymentMethod === 'card'){
      paymentData = {
        paymentMethod: 'card',
        //Solo enviamos los últimos 4 dígitos de la tarjeta
        cardDetails: { cardNumber: payment.cardNumber.slice(-4) },
        shippingAddress: address
      }
    } else {
      paymentData = {
        paymentMethod: 'pickup',
        userName: payment.userName
      }
    }

    //Los totales los calcula el servidor, solo enviamos los productos y el pago
    const order = {
      items: cart.map( item=>({
        productId: item._id,
        quantity: item.toSell
      })),
      payment: paymentData
    }

    const orderCreated = await createOrder(order);
    if (orderCreated){
      toast.success('Pedido realizado correctamente');
      clearCart();
      initOrder();
      navigate('/orders');
    } else {
      toast.error('Error al crear el pedido');
      isSending.current = false; //Permitimos intentarlo de nuevo
    }
  };

  return (
    <div className='w-full max-w-3xl mx-auto my-4 bg-zinc-800 rounded-md overflow-hidden'>
      {/* Stepper */}
      <div className='flex items-center px-8 py-5 border-b border-zinc-600'>
        {
          steps.map( (step, index)=>(
            <div key={index} className={`flex items-center ${ index < steps.length - 1 ? 'flex-1' : '' }`}>
              <div title={step}
                className={`w-7 h-7 shrink-0 flex items-center justify-center rounded-full text-xs text-white ${
                  stepOrder >= index + 1 ? "bg-blue-500" : "bg-gray-300"
                }`}
              >
                { index + 1}
              </div>
              {
                index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 ${ stepOrder > index + 1 ? "bg-blue-500" : "bg-gray-300" }`}></div>
                )
              }
            </div>
          ))
        }
      </div>

      {/* Step Content */}
      <div className='p-5'>
        { stepOrder === 1 && <CartResume /> }
        { stepOrder === 2 && <AddAddress /> }
        { stepOrder === 3 && <AddPayment /> }
        { stepOrder === 4 && (
          <div className='text-center'>
            <h2 className='text-2xl font-bold mb-3'>¡Pedido confirmado!</h2>
            <button onClick={finalizingSale}
              className='bg-green-600 text-white px-4 py-2 rounded-md'>
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SalesPage
