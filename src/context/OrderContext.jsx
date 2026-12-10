import { useState, useEffect } from 'react';
import { OrderContext } from "./UseOrdersContext";
import { useAuth } from './UseAuthContext';
import {
    createOrderRequest, updateStatusOrderRequest,
    getOrdersRequest, getUserOrderRequest,
    getOrderByIdRequest, deleteOrderRequest
} from '../api/orders';

export const OrdersProvider = ( { children }) =>{
    const { isAdmin } = useAuth();
    const [orders, setOrders ] = useState( [ ] );
    const [errors, setErrors ] = useState( [ ] );

    //Función para obtener las ordenes (admin obtiene todas, usuario las suyas)
    const getOrders = async ( ) =>{
        try {
            const res = isAdmin
                ? await getOrdersRequest()
                : await getUserOrderRequest();
            setOrders(res.data);
        } catch (error) {
            setErrors(error.response.data.message);
        }
    }; //Fin de getOrders

    //Función para crear una orden
    //Retorna true si se creó la orden y false si hubo error
    const createOrder = async (order)=>{
        try {
            await createOrderRequest(order);
            await getOrders();
            return true;
        } catch (error) {
            setErrors(error.response.data.message);
            return false;
        }
    }; //Fin de createOrder

    //Función para actualizar el status de una orden
    const updateStatusOrder = async (id, status) =>{
        try {
            await updateStatusOrderRequest(id, status);
            await getOrders();
        } catch (error) {
            setErrors(error.response.data.message);
        }
    }; //Fin de updateStatusOrder

    //Función para obtener una orden por id
    const getOrderById = async ( id ) =>{
        try {
            const res = await getOrderByIdRequest(id);
            return res.data;
        } catch (error) {
            setErrors(error.response.data.message);
        }
    };//Fin de getOrderById

    //Función para eliminar una orden (vista de administrador)
    const deleteOrder = async ( id ) =>{
        try {
            await deleteOrderRequest(id);
            await getOrders();
        } catch (error) {
            setErrors(error.response.data.message);
        }
    };//Fin de deleteOrder

    return (
        <OrderContext.Provider value = { {
            orders,
            errors,
            getOrders,
            createOrder,
            updateStatusOrder,
            getOrderById,
            deleteOrder
        } } >
            {children}
        </OrderContext.Provider>
    );
}; //Fin de OrdersProvider
