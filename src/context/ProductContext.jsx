import { ProductsContext } from "./UseProductContext";
import { useState, useEffect, useMemo } from "react";
import { toast } from 'react-toastify';
import {
    getProductsRequest,
    createProductRequest,
    deleteProductRequest,
    getProductRequest,
    updateProductRequestNoUpdateImage,
    updateProductRequest,
    getAllProductsRequest
} from '../api/products';

export const ProductsProvider = ( { children }) =>{
    const [products, setProducts] = useState([]);
    const [errors, setErrors] = useState([]);
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState({});
    const [payment, setPayment] = useState({});
    const [stepOrder, setStepOrder] = useState(1);

    //Obtener productos del admin
    const getProducts = async ()=>{
        try {
            const res = await getProductsRequest();
            setProducts(res.data);
        } catch (error) {
            setErrors(error.response.data.message);
        }
    };

    //Crear producto
    const createProduct = async (product)=>{
        try {
            const res = await createProductRequest(product);
            console.log(res.data);
            getProducts();
        } catch (error) {
            setErrors(error.response.data.message);
        }
    };

    //Eliminar producto
    const deleteProduct = async ( id ) =>{
        try {
            const res = await deleteProductRequest(id);
            getProducts();
        } catch (error) {
            setErrors(error.response.data.message);
        }
    };

    //Obtener producto por id
    const getProductById = async (id)=>{
        try {
            const res = await getProductRequest(id);
            return res.data;
        } catch (error) {
            setErrors(error.response.data.message);
        }
    };

    //Actualizar producto SIN cambiar imagen
    const updateProductNoUpdateImage = async (id, product)=>{
        try {
            const res = await updateProductRequestNoUpdateImage(id, product);
            console.log(res)
        } catch (error) {
            console.log(error)
        }
    };

    //Actualizar producto CON cambio de imagen
    const updateProduct = async ( id, product ) =>{
        try {
            const res = await updateProductRequest(id, product);
            console.log(res);
        } catch (error) {
            console.log(error);
        }
    };

    //Obtener todos los productos para la compra (usuario regular)
    const getAllProducts = async()=>{
        try {
            const res = await getAllProductsRequest();
            setProducts(res.data)
        } catch (error) {
            setErrors(error.response.data.message);
            console.log(error);
        }
    };

    /**************** FUNCIONES PARA EL CARRITO DE COMPRAS (4.3) ****************/

    //Costo total del carrito
    const getTotalCost = ()=>{
        const total = cart.reduce(
            (total, cartItem) => total + cartItem.price * cartItem.toSell, 0
        );
        return total.toFixed(2);
    };

    //Vaciar el carrito
    const clearCart = () =>{
        setCart([]);
    };

    //Incrementar cantidad de un producto en el carrito
    const incProduct = (idItem)=>{
        const item = cart.find((product) => product._id === idItem)
        if (!item) return;
        if (item.toSell >= item.quantity){
            toast.warn('Ha alcanzado el máximo de ' + item.quantity + ' productos en stock');
            return;
        }
        setCart( (prevCart) =>
            prevCart.map ( (cartItem) =>
                cartItem._id === idItem
                    ? { ...cartItem, toSell: cartItem.toSell + 1 }
                    : cartItem
            )
        );
        toast.success('Producto agregado al carrito')
    };

    //Decrementar cantidad de un producto en el carrito
    const decProduct = (idItem)=>{
        const item = cart.find((product) => product._id === idItem)
        if (!item) return;
        if (item.toSell > 1 ){
            setCart( (prevCart) =>
                prevCart.map ( (cartItem) =>
                    cartItem._id === idItem
                        ? { ...cartItem, toSell: cartItem.toSell - 1 }
                        : cartItem
                )
            );
        } else {
            setCart( (prevCart) =>
                prevCart.filter( (product) => product._id !== idItem)
            );
        }
        toast.warn('Producto eliminado al carrito')
    };

    //Remover un item del carrito
    const removeProduct = (idItem)=> {
        setCart( (prevCart) =>
            prevCart.filter( (product) => product._id !== idItem)
        );
        toast.warn('Producto eliminado al carrito')
    };

    //Agregar un producto al carrito
    const addToCart = (product)=>{
        const existingProduct = cart.find((productCart) => productCart._id === product._id)
        if (existingProduct) {
            incProduct(product._id);
            return;
        } else {
            if (product.quantity < 1) {
                toast.error(`"${product.name}" no tiene stock disponible`)
                return;
            }
            toast.success('Producto agregado al carrito')
            setCart((prevCart) => [...prevCart, { ...product, toSell: 1 }])
        }
    };

    //Total de productos del carrito (suma de toSell)
    const getTotalProducts = useMemo( ()=>{
        return cart.reduce( (total, product) => total + product.toSell, 0)
    }, [cart]);

    //Dirección y pago
    const updateAddress = (values)=>{ setAddress(values); };
    const updatePayment = (values)=>{ setPayment(values); };

    //Inicializar un pedido
    const initOrder = ()=>{
        setAddress({});
        setPayment({});
        setStepOrder(1);
    };

    //Paso actual del pedido
    const updateStepOrder = (value) =>{ setStepOrder(value); };

    //Impuestos 16%
    const calculateIva = (subtotal) =>{ return subtotal * 0.16; };

    //Subtotal (sin iva)
    const calculateSubTotal = useMemo( ()=>{
        return cart.reduce( (total, cartItem) => total + cartItem.price * cartItem.toSell, 0 );
    }, [cart]);

    //Total = subtotal + iva
    const calculateTotal = useMemo( ()=>{
        const subTotal = calculateSubTotal;
        const iva = calculateIva(subTotal);
        return subTotal + iva;
    }, [calculateSubTotal]);
    /**************** FIN DE FUNCIONES PARA EL CARRITO DE COMPRAS ****************/

    //useEffect para limpiar errores (5 s)
    useEffect(()=>{
        if (errors.length > 0){
            const timer = setTimeout(()=>{ setErrors([]); }, 5000);
            return ()=>clearTimeout(timer);
        }
    }, [errors]);

    return (
        <ProductsContext.Provider value={{
            products,
            cart,
            getProducts,
            createProduct,
            deleteProduct,
            getProductById,
            updateProductNoUpdateImage,
            updateProduct,
            getAllProducts,
            getTotalCost,
            clearCart,
            incProduct,
            decProduct,
            removeProduct,
            addToCart,
            getTotalProducts,
            address,
            updateAddress,
            payment,
            updatePayment,
            initOrder,
            stepOrder,
            updateStepOrder,
            calculateIva,
            calculateSubTotal,
            calculateTotal,
            errors
        }}>
            {children}
        </ProductsContext.Provider>
    )
}
