import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';
import { IoChevronDownSharp, IoPerson, IoList, IoBagAddSharp, IoLogOutSharp, IoCartOutline, IoReceiptOutline } from 'react-icons/io5';

function NavbarUser() {
  const { logOut, user } = useAuth();
  const { getTotalProducts } = useProducts();
  const navigate = useNavigate();

  return (
    <nav className="bg-zinc-700 my-3 flex justify-between py-5 px-10 rounded-lg">
      <h1 className="text-2xl font-bold">
        <Link to='/getallproducts'>Productos</Link>
      </h1>
      <ul className="flex gap-x-4 items-center">
        {/* Carrito con total de productos */}
        <li>
          <div className='relative' onClick={ ()=> navigate('/cart') }>
            <IoCartOutline size={30} />
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1'>
              {getTotalProducts}
            </span>
          </div>
        </li>
        <li className='flex items-center gap-x-1'>
          <IoPerson /> {user.username}
        </li>
        <li>
          <Menu>
            <MenuButton className='inline-flex items-center gap-2 bg-zinc-600 px-3 py-1.5 rounded-md'>
              Opciones <IoChevronDownSharp className='size-4' />
            </MenuButton>
            <MenuItems anchor='bottom end' className='w-52 origin-top-right rounded-xl border border-white/5 bg-zinc-800 p-1 text-sm text-white'>
              <MenuItem>
                <button className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-focus:bg-white/10'>
                  <IoLogOutSharp className='size-4 fill-white/30' />
                  <Link to='/' onClick={ ()=> logOut() }>Salir</Link>
                </button>
              </MenuItem>
              <div className="my-1 h-px bg-white/5" />
              <MenuItem>
                <button className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-focus:bg-white/10'
                        onClick={ ()=>navigate('/orders') }
                >
                  <IoReceiptOutline size={30} className="fill-white/30" />
                  Ordenes
                </button>
              </MenuItem>
              <div className="my-1 h-1 bg-zinc-800" />
              <MenuItem>
                <button onClick={ ()=> navigate('/getallproducts') }
                  className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-focus:bg-white/10'>
                  <IoList className='size-4 fill-white/30' /> Productos
                </button>
              </MenuItem>
            </MenuItems>
          </Menu>
        </li>
      </ul>
    </nav>
  )
}

export default NavbarUser
