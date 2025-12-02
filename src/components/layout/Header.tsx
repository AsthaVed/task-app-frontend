import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext'
import { Link } from 'react-router-dom';

const Header = () => {
  const { darkMode, toggleTheme } = useTheme();
  const {logout, token, user} = useAuth();

  return (
    <header
      className={`p-4 flex justify-between items-center
      ${darkMode ? "bg-black text-white" : "bg-gray-100 text-black"}`}
    >
      <h1 className="font-bold text-xl">Task Manager</h1>

      <div className='flex gap-5'>
        {token ? (
        <><div className='flex items-center'><p>Hi {user?.name}</p></div>
        <button onClick={logout} className='px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700'>Logout</button>
        </>
      ) : (
        <>
        <Link to='/signup'>Signup</Link>
        <Link to='/login'>Login</Link></>
      )}
        <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
      
      
      </div>
    </header>
  );
};

export default Header;
