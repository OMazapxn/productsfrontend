import { useForm, Controller } from 'react-hook-form';
import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema } from '../schemas/createProductSchema';
import { useProducts } from '../context/UseProductContext';
import { IoBagAdd, IoCloseSharp } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';
import uploadIcon from '../assets/addphoto.svg';

function ProductsFormPage() {
  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(productSchema)
  });
  const { createProduct, getProducts, getProductById, updateProduct, updateProductNoUpdateImage, errors: productErrors } = useProducts();
  const navigate = useNavigate();
  const params = useParams();
  const inputImage = useRef(null);
  const [selectedImage, setSelectedImage] = useState(uploadIcon);
  const [updateImage, setUpdateImage] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);

  const handleImageClick = ()=>{
    inputImage.current.click();
  };

  const handleImageChange = ( e, field )=>{
    const file = e.target.files[0];
    field.onChange(file); //Guardamos el archivo en el formulario
    setSelectedImage(file ? URL.createObjectURL(file) : uploadIcon);
    setUpdateImage(true);
  };

  //Cargar datos del producto en modo edición
  useEffect( ()=>{
    async function loadProduct() {
      if(params.id){
        setIsUpdate(true);
        const product = await getProductById(params.id);
        setValue('name', product.name);
        setValue('price', product.price + "");
        setValue('quantity', product.quantity + "");
        setValue('image', product.image);
        setSelectedImage(product.image);
      }
    }
    loadProduct();
  }, [ ]);

  const onSubmit = handleSubmit( async (data)=>{
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('price', data.price);
    formData.append('quantity', data.quantity);
    formData.append('image', data.image);

    if(params.id){ //Actualiza producto
      if (!updateImage) { //Sin cambiar la imagen
        const updateData = {
          "name": data.name,
          "price": data.price + "",
          "quantity": data.quantity + "",
        }
        await updateProductNoUpdateImage(params.id, updateData)
      } else { //Cambia también la imagen
        await updateProduct(params.id, formData);
      }
    } else { //Crea un nuevo producto
      await createProduct(formData)
    }
    await getProducts();
    navigate('/products');
  });

  return (
    <div className='bg-zinc-800 max-w-md w-full p-10 rounded-md'>
      <h1 className='text-3xl font-bold mb-5'>Producto</h1>
      <form onSubmit={onSubmit}>
        <div className='mb-2'>
          <label>Nombre del producto</label>
          <input type="text"
            className='w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2'
            placeholder='Nombre del producto'
            { ...register("name") }
            autoFocus
          />
          { errors.name && (<span className='text-red-500'>{errors.name.message}</span>) }
        </div>
        <div className='mb-2'>
          <label>Precio</label>
          <input type="number" step="0.10" min="0"
            className='w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2'
            placeholder='Precio del producto'
            { ...register("price") }
          />
          { errors.price && (<span className='text-red-500'>{errors.price.message}</span>) }
        </div>
        <div className='mb-2'>
          <label>Cantidad</label>
          <input type="number"
            className='w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2'
            placeholder='Cantidad de productos'
            { ...register("quantity") }
          />
          { errors.quantity && (<span className='text-red-500'>{errors.quantity.message}</span>) }
        </div>
        <div className='py-2 my-2'>
          {
            selectedImage && (
              <img
                src={selectedImage}
                alt='Imagen seleccionada'
                width={200}
                height={200}
                className='max-h-50 object-contain'
                onClick={handleImageClick}
              />
            )
          }
          <Controller
            name="image"
            control={control}
            render={ ( { field } ) => (
              <input
                type="file"
                ref={inputImage}
                onChange={ (e)=> handleImageChange(e, field)}
                className='hidden'
              />
            )}
          />
        </div>
        <Tooltip title={isUpdate ? "Actualizar producto" : "Agregar producto"} placement='right-end'>
          <button type="submit"
            className='bg-transparent hover:bg-zinc-500 text-zinc-500 font-semibold hover:text-white py-2 px-4 border border-zinc-500 hover:border-transparent rounded'
          >
            Guardar <IoBagAdd size={30} />
          </button>
        </Tooltip>
        <button type='button' onClick={ ()=> navigate('/products') }
          className='bg-transparent hover:bg-zinc-500 text-zinc-500 font-semibold hover:text-white py-2 px-4 border border-zinc-500 hover:border-transparent rounded mx-2'
        >
          Cancelar <IoCloseSharp size={30} />
        </button>
      </form>
    </div>
  )
}

export default ProductsFormPage;
