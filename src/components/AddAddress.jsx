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

  return (
    <div className='w-full border-t border-gray-500 mt-4'>
      <div className='bg-zinc-800 p-5 rounded-md w-full pb-2'>
        <h1 className='text-2xl font-bold'>Dirección de envío</h1>
      </div>
      <form onSubmit={onSubmit}>
        <div>
          <div className='p-1 m-1'>
            <label htmlFor='name'>Nombre</label>
          </div>
          <div className='relative flex'>
            <input type="text"
              className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
              placeholder='Nombre'
              { ...register("name") }
            />
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-green-500 pointer-events-none'>
              <IoPersonOutline size={20} />
            </div>
          </div>
          { errors.name && (<span className='text-red-500'>{errors.name.message}</span>) }
        </div>
        <div>
          <div className='p-1 m-1'>
            <label htmlFor='address'>Dirección</label>
          </div>
          <div className='relative flex'>
            <input type="text"
              className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
              placeholder='Dirección'
              { ...register("address") }
            />
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-yellow-500 pointer-events-none'>
              <FaRegAddressCard size={20} />
            </div>
          </div>
          { errors.address && (<span className='text-red-500'>{errors.address.message}</span>) }
        </div>
        <div>
          <div className='p-1 m-1'>
            <label htmlFor='phone'>Teléfono</label>
          </div>
          <div className='relative flex'>
            <input type="text"
              className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
              placeholder='Teléfono'
              { ...register("phone") }
            />
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center text-blue-500 pointer-events-none'>
              <MdPhoneIphone size={20} />
            </div>
          </div>
          { errors.phone && (<span className='text-red-500'>{errors.phone.message}</span>) }
        </div>
        <div className='bg-zinc-800 p-5 rounded-md w-full pb-2 flex justify-between'>
          <Tooltip title="Revisar pedido" placement='left-end'>
            <button type='button' onClick={reviewOrder}
              className='bg-transparent hover:bg-lime-700 text-lime-500 font-semibold hover:text-white py-2 px-4 border border-gray-700 hover:border-transparent rounded mb-2 mt-2 flex'>
              <GrFormPreviousLink className='mr-2 w-5 h-5' size={30} /> Revisar
            </button>
          </Tooltip>
          <Tooltip title="Método de pago" placement='right-end'>
            <button type='submit'
              className='bg-transparent hover:bg-lime-700 text-lime-500 font-semibold hover:text-white py-2 px-4 border border-gray-700 hover:border-transparent rounded mb-2 mt-2 flex'>
              Método de pago <GrFormNextLink className='ml-2 w-5 h-5' size={30} />
            </button>
          </Tooltip>
        </div>
      </form>
    </div>
  )
}

export default AddAddress
