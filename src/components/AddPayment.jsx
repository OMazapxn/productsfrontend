import { useForm } from 'react-hook-form';
import { useProducts } from "../context/UseProductContext";
import { zodResolver } from '@hookform/resolvers/zod';
import { paymentSchema } from '../schemas/paymentSchema';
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

  const labelClass = 'block text-xs font-semibold text-gray-100 mb-1';
  const inputClass = 'pl-10 pr-4 py-1.5 border rounded-md w-full text-sm text-gray-700 bg-white';
  const errorClass = 'text-red-500 text-xs mt-1';
  const btnClass = 'bg-transparent hover:bg-zinc-700 text-lime-500 font-semibold text-sm py-1.5 px-4 border border-zinc-600 rounded flex items-center gap-2';

  return (
    <div className='w-full'>
      <h1 className='text-xl font-bold mb-3'>Método de pago</h1>
      <form>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center'>
          {/* Opciones de pago */}
          <div className='flex justify-center items-center gap-4 text-sm'>
            <div className='flex items-center gap-1'>
              {/* Recoger en tienda */}
              <input id='pickup' type='radio' value='pickup'
                { ...register('paymentMethod') }
                checked={ paymentMethod === 'pickup'}
                onClick={ ()=> handlePaymentMethodChange('pickup')}
                className='h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500'
              />
              <label htmlFor='pickup' className='text-white'>Recoger en tienda</label>
            </div>
            <div className='flex items-center gap-1'>
              {/* Pago con tarjeta */}
              <input id='card' type='radio' value='card'
                { ...register('paymentMethod') }
                checked={ paymentMethod === 'card'}
                onClick={ ()=> handlePaymentMethodChange('card')}
                className='h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500'
              />
              <label htmlFor='card' className='text-white'>Pago con tarjeta</label>
            </div>
          </div>

          {/* Formulario para datos con tarjeta */}
          <div className='flex flex-col gap-3 max-w-xs w-full md:justify-self-end'>
            {
              paymentType === 'card' && (
                <>
                  {/* Número de tarjeta */}
                  <div>
                    <label htmlFor='cardNumber' className={labelClass}>Número de tarjeta</label>
                    <div className='relative flex'>
                      <input type="text" id='cardNumber' maxLength={23}
                        value={cardNumber || ''}
                        onChange={handleCardNumberChange}
                        className={inputClass}
                        placeholder='1234 5678 9012 3456'
                      />
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-yellow-500 pointer-events-none'>
                        <IoCardOutline size={18} />
                      </div>
                    </div>
                    { errors?.cardNumber && (<div className={errorClass}>{errors.cardNumber.message}</div>) }
                  </div>

                  {/* Nombre en la tarjeta */}
                  <div>
                    <label htmlFor='cardName' className={labelClass}>Nombre en la tarjeta</label>
                    <div className='relative flex'>
                      <input type="text" id='cardName'
                        { ...register('cardName') }
                        className={inputClass}
                        placeholder='Juanito Alcachofas'
                      />
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-green-500 pointer-events-none'>
                        <IoPersonOutline size={18} />
                      </div>
                    </div>
                    { errors?.cardName && (<div className={errorClass}>{errors.cardName.message}</div>) }
                  </div>

                  {/* Fecha de expiración */}
                  <div>
                    <label htmlFor='expirationDate' className={labelClass}>Fecha de expiración (mm/aa)</label>
                    <div className='relative flex'>
                      <input type="text" id='expirationDate' maxLength={5}
                        value={expirationDate || ''}
                        onChange={handleDateChange}
                        className={inputClass}
                        placeholder='MM/AA'
                      />
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-blue-500 pointer-events-none'>
                        <BsCalendar2Date size={18} />
                      </div>
                    </div>
                    { errors?.expirationDate && (<div className={errorClass}>{errors.expirationDate.message}</div>) }
                  </div>

                  {/* CCV */}
                  <div>
                    <label htmlFor='ccv' className={labelClass}>CCV</label>
                    <div className='relative flex'>
                      <input type="text" id='ccv'
                        { ...register('ccv') }
                        className={inputClass}
                        placeholder='123'
                        autoComplete='false'
                        onChange={ (e)=>{
                          const val = e.target.value.replace(/\D/g, '').slice(0,3);
                          setValue('ccv', val);
                          trigger('ccv');
                        }}
                      />
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-orange-500 pointer-events-none'>
                        <FaCcMastercard size={18} />
                      </div>
                    </div>
                    { errors?.ccv && (<div className={errorClass}>{errors.ccv.message}</div>) }
                  </div>
                </>
              )
            }
          </div>
          {/* Fin de formulario para datos con tarjeta */}
        </div>

        <div className='flex justify-between mt-5'>
          <ToolTip title="Revisar dirección" placement='left-end'>
            <button type='button' onClick={reviewAddress} className={btnClass}>
              Revisar Dirección <GrFormPreviousLink size={20} />
            </button>
          </ToolTip>
          <ToolTip title="Finalizar orden" placement='right-end'>
            <button type='submit' onClick={handleSubmit(onSubmit)} className={btnClass}>
              Finalizar Pedido <GrFormNextLink size={20} />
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
