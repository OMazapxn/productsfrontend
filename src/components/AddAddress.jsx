import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addressSchema } from '../schemas/addresSchema';
import { useProducts } from '../context/UseProductContext';
import { IoPersonOutline } from 'react-icons/io5';
import { FaRegAddressCard } from 'react-icons/fa6';
import { GrFormNextLink, GrFormPreviousLink } from 'react-icons/gr';
import { MdPhoneIphone } from 'react-icons/md';
import Tooltip from '@mui/material/Tooltip';

function AddAddress() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(addressSchema)
  });
  const { updateAddress, updateStepOrder } = useProducts();

  const onSubmit = handleSubmit( (data)=>{
    updateAddress(data);
    updateStepOrder(3); //avanza al método de pago
  });

  //Regresa al resumen del pedido
  const reviewOrder = ()=>{
    updateStepOrder(1);
  };

  const inputClass = 'pl-10 pr-4 py-1.5 border rounded-md w-full text-sm text-gray-700 bg-white';
  const btnClass = 'bg-transparent hover:bg-zinc-700 text-amber-400 font-semibold text-sm py-1.5 px-4 border border-zinc-600 rounded flex items-center gap-2';

  return (
    <div className='w-full'>
      <h1 className='text-xl font-bold mb-3'>Dirección de envío</h1>
      <form onSubmit={onSubmit} className='flex flex-col gap-2'>
        <div>
          <label htmlFor='name' className='block text-sm font-semibold mb-1'>Nombre completo</label>
          <div className='relative flex'>
            <input type="text" id='name'
              className={inputClass}
              placeholder='Nombre completo'
              { ...register("name") }
            />
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-amber-500 pointer-events-none'>
              <IoPersonOutline size={18} />
            </div>
          </div>
          { errors.name && (<span className='text-red-500 text-sm'>{errors.name.message}</span>) }
        </div>
        <div>
          <label htmlFor='address' className='block text-sm font-semibold mb-1'>Dirección</label>
          <div className='relative flex'>
            <input type="text" id='address'
              className={inputClass}
              placeholder='Dirección'
              { ...register("address") }
            />
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-blue-500 pointer-events-none'>
              <FaRegAddressCard size={18} />
            </div>
          </div>
          { errors.address && (<span className='text-red-500 text-sm'>{errors.address.message}</span>) }
        </div>
        <div>
          <label htmlFor='phone' className='block text-sm font-semibold mb-1'>Teléfono</label>
          <div className='relative flex'>
            <input type="text" id='phone'
              className={inputClass}
              placeholder='Teléfono'
              { ...register("phone") }
            />
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-green-500 pointer-events-none'>
              <MdPhoneIphone size={18} />
            </div>
          </div>
          { errors.phone && (<span className='text-red-500 text-sm'>{errors.phone.message}</span>) }
        </div>
        <div className='flex justify-between mt-4'>
          <Tooltip title="Revisar pedido" placement='left-end'>
            <button type='button' onClick={reviewOrder} className={btnClass}>
              Revisar Pedido <GrFormPreviousLink size={20} />
            </button>
          </Tooltip>
          <Tooltip title="Método de pago" placement='right-end'>
            <button type='submit' className={btnClass}>
              Método de pago <GrFormNextLink size={20} />
            </button>
          </Tooltip>
        </div>
      </form>
    </div>
  )
}

export default AddAddress
