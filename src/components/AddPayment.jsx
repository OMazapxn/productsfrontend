import { useForm } from 'react-hook-form';
import { useProducts } from "../context/UseProductContext";
import { zodResolver } from '@hookform/resolvers/zod';
import { paymentSchema, validateCard } from '../schemas/paymentSchema';
import { IoCardOutline, IoPersonOutline } from 'react-icons/io5';
import { BsCalendar2Date } from 'react-icons/bs';
import { FaCcMastercard } from 'react-icons/fa6';
import { GrFormNextLink, GrFormPreviousLink } from 'react-icons/gr';
import ToolTip from '@mui/material/Tooltip';
import { useAuth } from '../context/UseAuthContext';
import { useState } from 'react';
import ConfirmModal from './ConfirmModal';

function AddPayment() {
  const { user } = useAuth();
  const { register, handleSubmit, formState:{errors}, setValue, watch, trigger } = useForm({
    resolver: zodResolver(paymentSchema),
    //Por defecto se recoge en tienda con el nombre del usuario
    defaultValues: { paymentMethod: 'pickup', userName: user.username }
  });
  const { updatePayment, updateStepOrder } = useProducts();
  const [paymentType, setPaymentType] = useState('pickup');
  const [isModalOpen, setIsModalOpen] = useState(false);

  //Observar método de pago para detectar cambios
  const paymentMethod = watch('paymentMethod');
  const cardNumber = watch('cardNumber');
  const expirationDate = watch('expirationDate');

  const handlePaymentMethodChange = (method)=>{
    if( method === 'card'){
      setValue('paymentMethod', 'card');
      setPaymentType("card");
    } else {
      setValue('paymentMethod', 'pickup');
      setPaymentType('pickup');
    }
  };

  //Agrupa el número de tarjeta en bloques de 4
  const formatCardNumber = (value)=>{
    return value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
  };

  //Controla el cambio del número de tarjeta y lo valida
  const handleCardNumberChange = ( e )=>{
    const inputValue = e.target.value;
    const formatted = formatCardNumber(inputValue);
    setValue('cardNumber', formatted);
    const cleanValue = formatted.replace(/\s/g, '');
    setValue('cardNumberClean', cleanValue);
    trigger('cardNumber');
  };

  //Controla el cambio de la fecha de expiración (MM/YY)
  const handleDateChange = ( e )=>{
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 3) value = value.slice(0,2) + '/' + value.slice(2,4);
    setValue('expirationDate', value);
    trigger('expirationDate');
  };

  const onSubmit = handleSubmit( (data)=>{
    if (data.paymentMethod === 'pickup'){
      data = { paymentMethod: 'pickup', userName: user.username };
    }
    updatePayment(data);
    setIsModalOpen(true); //abre el modal de confirmación
  });

  //Regresa a la dirección
  const reviewAddress = ()=>{
    updateStepOrder(2);
  };

  return (
    <div className='w-full border-t border-gray-500 mt-4'>
      <div className='bg-zinc-800 p-5 rounded-md w-full pb-2'>
        <h1 className='text-2xl font-bold h-full items-center pb-2 ml-4'>Método de pago</h1>
      </div>
      <form>
        <div className='flex justify-around bg-zinc-800 rounded-md w-full'>
          <div className='flex items-center flex-row'>
            {/* Recoger en tienda */}
            <input id='pickup' type='radio' value='pickup'
              { ...register('paymentMethod') }
              checked={ paymentMethod === 'pickup'}
              onClick={ ()=> handlePaymentMethodChange('pickup')}
              className='h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500'
            />
            <div className='p-1 m-1'>
              <label htmlFor='pickup' className='text-white'>Recoger en tienda</label>
            </div>
          </div>
          <div className='flex items-center flex-row'>
            {/* Pago con tarjeta */}
            <input id='card' type='radio' value='card'
              { ...register('paymentMethod') }
              checked={ paymentMethod === 'card'}
              onClick={ ()=> handlePaymentMethodChange('card')}
              className='h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500'
            />
            <div className='p-1 m-1'>
              <label htmlFor='card' className='text-white'>Pago con tarjeta</label>
            </div>
          </div>
        </div>

        {/* Formulario para datos con tarjeta */}
        {
          paymentType === 'card' && (
            <div className='bg-zinc-800 p-5 rounded-md w-full'>
              {/* Número de tarjeta */}
              <div className='text-sm font-medium text-gray-100'>
                <label htmlFor='cardNumber'>Número de tarjeta</label>
              </div>
              <div className='relative flex'>
                <input type="text" maxLength={23}
                  value={cardNumber || ''}
                  onChange={handleCardNumberChange}
                  className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                  placeholder='1234 5678 9012 3456'
                />
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-yellow-500 pointer-events-none'>
                  <IoCardOutline size={20} />
                </div>
              </div>
              { errors?.cardNumber && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>{errors.cardNumber.message}</div>
              )}

              {/* Nombre en la tarjeta */}
              <div className='text-sm font-medium text-gray-100'>
                <label htmlFor='cardName'>Nombre en la tarjeta</label>
              </div>
              <div className='relative flex'>
                <input type="text"
                  { ...register('cardName') }
                  className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                  placeholder='Juanito Alcachofas'
                />
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-green-500 pointer-events-none'>
                  <IoPersonOutline size={20} />
                </div>
              </div>
              { errors?.cardName && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>{errors.cardName.message}</div>
              )}

              {/* Fecha de expiración */}
              <div className='text-sm font-medium text-gray-100'>
                <label htmlFor='expirationDate'>Fecha de expiración</label>
              </div>
              <div className='relative flex'>
                <input type="text" maxLength={5}
                  value={expirationDate || ''}
                  onChange={handleDateChange}
                  className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                  placeholder='MM/YY'
                />
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-blue-500 pointer-events-none'>
                  <BsCalendar2Date size={20} />
                </div>
              </div>
              { errors?.expirationDate && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>{errors.expirationDate.message}</div>
              )}

              {/* CCV */}
              <div className='text-sm font-medium text-gray-100'>
                <label htmlFor='ccv'>CCV</label>
              </div>
              <div className='relative flex'>
                <input type="text"
                  { ...register('ccv') }
                  className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                  placeholder='123'
                  autoComplete='false'
                  onChange={ (e)=>{
                    const val = e.target.value.replace(/\D/g, '').slice(0,3);
                    setValue('ccv', val);
                    trigger('ccv');
                  }}
                />
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-orange-500 pointer-events-none'>
                  <FaCcMastercard size={20} />
                </div>
              </div>
              { errors?.ccv && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>{errors.ccv.message}</div>
              )}
            </div>
          )
        }
        {/* Fin de formulario para datos con tarjeta */}

        <div className='bg-zinc-800 p-5 rounded-md w-full pb-2 flex justify-between'>
          <ToolTip title="Revisar dirección" placement='left-end'>
            <button type='button' onClick={reviewAddress}
              className='bg-transparent hover:bg-lime-700 text-lime-500 font-semibold hover:text-white py-2 px-4 border border-gray-700 hover:border-transparent rounded mb-2 mt-2 flex'>
              <GrFormPreviousLink className='mr-2 w-5 h-5' size={30} /> Dirección
            </button>
          </ToolTip>
          <ToolTip title="Finalizar orden" placement='right-end'>
            <button className='bg-transparent hover:bg-lime-700 text-lime-500 font-semibold hover:text-white py-2 px-4 border border-gray-700 hover:border-transparent rounded mb-2 mt-2 flex'
              onClick={handleSubmit(onSubmit)}
              type='submit'
            >
              Finalizar <GrFormNextLink className='ml-2 w-5 h-5' size={30} />
            </button>
          </ToolTip>
        </div>
      </form>

      {/* Modal de confirmación */}
      <ConfirmModal
        isOpen={isModalOpen}
        onClose={ ()=> setIsModalOpen(false) }
        onConfirm={ ()=> { setIsModalOpen(false); updateStepOrder(4); } }
        title="Confirmar pedido"
        text="¿Estás seguro que deseas confirmar este pedido? Esta acción no se puede deshacer."
        btnCancel="Cancelar"
        btnAccept="Confirmar"
      />
    </div>
  )
}

export default AddPayment
