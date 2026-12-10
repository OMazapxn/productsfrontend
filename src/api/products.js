import axios from './axiosInstance';

//Obtener todos los productos (del admin)
export const getProductsRequest = ( ) => axios.get('/products');

//Crear un producto (multipart por la imagen)
export const createProductRequest = ( product ) => axios.post('/products', product , {
    headers: { 'Content-Type' : 'multipart/form-data' }
});

//Obtener un producto por id
export const getProductRequest = ( id ) => axios.get('/products/'+id );

//Eliminar un producto por id
export const deleteProductRequest = (id ) => axios.delete('/products/' + id );

//Editar un producto SIN cambiar la imagen
export const updateProductRequestNoUpdateImage = (id, product) => axios.put('/products/'+ id, product);

//Editar un producto y CAMBIAR la imagen (multipart)
export const updateProductRequest = ( id, product ) =>
    axios.put('/products/updatewithimage/'+id, product, {
        headers: { 'Content-Type':'multipart/form-data' }
    });

//Obtener todos los productos para la vista pública de compra (4.3)
export const getAllProductsRequest = () => axios.get('/getallproducts');
