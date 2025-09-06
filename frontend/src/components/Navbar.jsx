import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
    const [visible, setVisible] = useState(false);
    const { setShowSearch, getCartCount, user, logoutUser } = useContext(ShopContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        setVisible(false);
    };

    const handleProfileClick = () => {
        if (user) {
            navigate('/profile');
        } else {
            navigate('/login');
        }
        setVisible(false);
    };

    const handleOrdersClick = () => {
        if (user) {
            navigate('/orders');
            setVisible(false);
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="flex items-center justify-between py-5 font-medium">

            <Link to={'/'} className="flex items-center">
                <img src={assets.logo} className="w-48 h-auto" alt="NaZoBooks Logo" />
            </Link>

            {/* Desktop Navigation */}
            <ul className='hidden sm:flex gap-8 text-sm text-gray-700'>
                <NavLink 
                    to='/' 
                    className={({ isActive }) => 
                        `flex flex-col items-center gap-1 transition-colors duration-200 ${
                            isActive ? 'text-black font-semibold' : 'text-gray-600 hover:text-black'
                        }`
                    }
                >
                    <p>HOME</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-black transition-all duration-200' />
                </NavLink>
                <NavLink 
                    to='/collection' 
                    className={({ isActive }) => 
                        `flex flex-col items-center gap-1 transition-colors duration-200 ${
                            isActive ? 'text-black font-semibold' : 'text-gray-600 hover:text-black'
                        }`
                    }
                >
                    <p>COLLECTION</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-black transition-all duration-200' />
                </NavLink>
                <NavLink 
                    to='/about' 
                    className={({ isActive }) => 
                        `flex flex-col items-center gap-1 transition-colors duration-200 ${
                            isActive ? 'text-black font-semibold' : 'text-gray-600 hover:text-black'
                        }`
                    }
                >
                    <p>ABOUT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-black transition-all duration-200' />
                </NavLink>
                <NavLink 
                    to='/contact' 
                    className={({ isActive }) => 
                        `flex flex-col items-center gap-1 transition-colors duration-200 ${
                            isActive ? 'text-black font-semibold' : 'text-gray-600 hover:text-black'
                        }`
                    }
                >
                    <p>CONTACT US</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-black transition-all duration-200' />
                </NavLink>
            </ul>

            {/* Right Side Actions */}
            <div className='flex items-center gap-6'>

                {/* Search Icon */}
                <img 
                    onClick={() => setShowSearch(true)} 
                    src={assets.search_icon} 
                    className='w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity' 
                    alt="Search" 
                    title="Search products"
                />

                {/* User Profile with Dropdown */}
                <div className='group relative'>
                    <div 
                        onClick={handleProfileClick}
                        className="cursor-pointer hover:opacity-70 transition-opacity"
                        title={user ? 'My Account' : 'Login'}
                    >
                        <img src={assets.profile_icon} className='w-5 h-5' alt="Profile" />
                    </div>
                    
                    {/* Dropdown Menu */}
                    <div className='group-hover:block hidden absolute right-0 top-full pt-3 z-50'>
                        <div className='flex flex-col gap-2 w-48 py-3 bg-white border border-gray-200 rounded-lg shadow-xl'>
                            {user ? (
                                <>
                                    <div className='px-4 py-2 border-b border-gray-100'>
                                        <p className='text-sm font-medium text-gray-900'>Welcome back!</p>
                                        <p className='text-xs text-gray-600 truncate'>{user.email}</p>
                                    </div>
                                    <Link 
                                        to="/profile"
                                        className='px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors'
                                    >
                                        👤 My Profile
                                    </Link>
                                    <button 
                                        onClick={handleOrdersClick}
                                        className='px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors'
                                    >
                                        📦 My Orders
                                    </button>
                                    <button 
                                        onClick={handleLogout}
                                        className='px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors border-t border-gray-100'
                                    >
                                        🚪 Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button 
                                        onClick={() => navigate('/login')}
                                        className='px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors'
                                    >
                                        🔐 Login / Register
                                    </button>
                                    <div className='px-4 py-2 text-xs text-gray-500 border-t border-gray-100'>
                                        Login to access your account
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Shopping Cart */}
                <Link 
                    to={'/cart'} 
                    className='relative hover:opacity-70 transition-opacity'
                    title="Shopping Cart"
                >
                    <img src={assets.cart_icon} className='w-5 h-5 min-w-5' alt="Cart" />
                    {getCartCount() > 0 && (
                        <span className='absolute -right-2 -bottom-2 w-5 h-5 flex items-center justify-center bg-red-600 text-white text-xs font-bold rounded-full animate-pulse'>
                            {getCartCount() > 99 ? '99+' : getCartCount()}
                        </span>
                    )}
                </Link>

                {/* Mobile Menu Button */}
                <img 
                    onClick={() => setVisible(true)} 
                    src={assets.menu_icon} 
                    className='w-5 h-5 cursor-pointer sm:hidden hover:opacity-70 transition-opacity' 
                    alt="Menu" 
                    title="Open menu"
                />
            </div>

            {/* Mobile Sidebar Menu */}
            <div className={`fixed top-0 right-0 bottom-0 bg-white z-50 transition-all duration-300 transform ${
                visible ? 'translate-x-0 w-80' : 'translate-x-full w-0'
            } sm:hidden`}>
                
                {/* Header */}
                <div className='flex items-center justify-between p-4 border-b border-gray-200'>
                    <span className='text-lg font-semibold'>Menu</span>
                    <button 
                        onClick={() => setVisible(false)}
                        className='p-2 hover:bg-gray-100 rounded-lg transition-colors'
                    >
                        <img src={assets.cross_icon} className='w-4 h-4' alt="Close" />
                    </button>
                </div>

                {/* User Info */}
                {user && (
                    <div className='p-4 border-b border-gray-200 bg-gray-50'>
                        <p className='text-sm font-medium text-gray-900'>Welcome, {user.name}!</p>
                        <p className='text-xs text-gray-600 truncate'>{user.email}</p>
                    </div>
                )}

                {/* Navigation Links */}
                <div className='flex flex-col p-4'>
                    <NavLink 
                        to='/' 
                        onClick={() => setVisible(false)}
                        className={({ isActive }) => 
                            `py-3 px-4 rounded-lg mb-2 transition-colors ${
                                isActive ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
                            }`
                        }
                    >
                        🏠 Home
                    </NavLink>
                    <NavLink 
                        to='/collection' 
                        onClick={() => setVisible(false)}
                        className={({ isActive }) => 
                            `py-3 px-4 rounded-lg mb-2 transition-colors ${
                                isActive ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
                            }`
                        }
                    >
                        📚 Collection
                    </NavLink>
                    <NavLink 
                        to='/about' 
                        onClick={() => setVisible(false)}
                        className={({ isActive }) => 
                            `py-3 px-4 rounded-lg mb-2 transition-colors ${
                                isActive ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
                            }`
                        }
                    >
                        ℹ️ About
                    </NavLink>
                    <NavLink 
                        to='/contact' 
                        onClick={() => setVisible(false)}
                        className={({ isActive }) => 
                            `py-3 px-4 rounded-lg mb-2 transition-colors ${
                                isActive ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
                            }`
                        }
                    >
                        📞 Contact Us
                    </NavLink>

                    {/* User Actions */}
                    <div className='border-t border-gray-200 mt-4 pt-4'>
                        {user ? (
                            <>
                                <Link 
                                    to="/profile"
                                    onClick={() => setVisible(false)}
                                    className='w-full text-left py-3 px-4 rounded-lg mb-2 text-gray-700 hover:bg-gray-100 transition-colors block'
                                >
                                    👤 My Profile
                                </Link>
                                <button 
                                    onClick={handleOrdersClick}
                                    className='w-full text-left py-3 px-4 rounded-lg mb-2 text-gray-700 hover:bg-gray-100 transition-colors'
                                >
                                    📦 My Orders
                                </button>
                                <button 
                                    onClick={handleLogout}
                                    className='w-full text-left py-3 px-4 rounded-lg text-red-600 hover:bg-red-50 transition-colors'
                                >
                                    🚪 Logout
                                </button>
                            </>
                        ) : (
                            <button 
                                onClick={() => {
                                    navigate('/login');
                                    setVisible(false);
                                }}
                                className='w-full text-left py-3 px-4 rounded-lg bg-black text-white hover:bg-gray-800 transition-colors'
                            >
                                🔐 Login / Register
                            </button>
                        )}
                    </div>
                </div>

                {/* Cart in Mobile Menu */}
                <div className='absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white'>
                    <Link 
                        to='/cart' 
                        onClick={() => setVisible(false)}
                        className='flex items-center justify-between py-3 px-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors'
                    >
                        <span className='font-medium'>🛒 Shopping Cart</span>
                        {getCartCount() > 0 && (
                            <span className='w-6 h-6 flex items-center justify-center bg-red-600 text-white text-xs font-bold rounded-full'>
                                {getCartCount()}
                            </span>
                        )}
                    </Link>
                </div>
            </div>

            {/* Overlay for mobile menu */}
            {visible && (
                <div 
                    className='fixed inset-0 bg-black bg-opacity-50 z-40 sm:hidden'
                    onClick={() => setVisible(false)}
                />
            )}
        </div>
    )
}

export default Navbar