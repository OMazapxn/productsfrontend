import { useAuth } from '../context/UseAuthContext';
import { Link } from 'react-router';
import NavbarAdmin from './NavbarAdmin';
import NavbarUser from './NavbarUser';

function Navbar() {
  const { isAuthenticated, isAdmin } = useAuth();

  if(isAuthenticated && isAdmin)
    return <NavbarAdmin />
  else if (isAuthenticated)
    return <NavbarUser />

  return (
    <nav className="bg-zinc-700 my-3 flex justify-between py-5 px-10 rounded-lg">
      <h1 className="text-2xl font-bold">Productos</h1>
      <ul className="flex gap-x-2">
        <li>
          <Link to='/login' className='bg-zinc-500 px-4 py-1 rounded-sm'>Login</Link>
        </li>
        <li>
          <Link to='/register' className='bg-zinc-500 px-4 py-1 rounded-sm'>Register</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
