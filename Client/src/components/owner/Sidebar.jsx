import React, { useState } from 'react'
import { assets, ownerMenuLinks } from '../../assets/assets'
import { NavLink, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { toast } from 'react-hot-toast';

const Sidebar = () => {

    const {user, axios, fetchUser} = useAppContext()
    const location = useLocation('')
    const [image, setImage] = useState('')

    const updateImage = async () => {
       try {
        if (!image) {
          toast.error('Please select an image')
          return
        }

        const formData = new FormData();
        formData.append("image", image);

        const {data} = await axios.post('/api/owner/update-image', formData)

        if (data.success) {
            fetchUser()
            toast.success(data.message)
            setImage('')
        } else {
            toast.error(data.message)
        }
       } catch(error) {
        console.error('Error updating image:', error)
        toast.error(error.response?.data?.message || error.message || "Failed to update image")
       }
    }

    return (
        <div className='sticky top-0 h-screen bg-white md:flex flex-col items-center pt-8 max-w-13 md:max-w-64 w-full border-r border-gray-200 text-sm shadow-sm transition-colors overflow-y-auto'>

            <div className='group relative mb-4'>
                <label htmlFor="image" className='block'>
                    <div className='relative'>
                        <img 
                            src={image ? URL.createObjectURL(image) : user?.image || 'https://via.placeholder.com/150'} 
                            alt="" 
                            className='h-12 md:h-20 w-12 md:w-20 rounded-full mx-auto object-cover border-4 border-gray-100 shadow-lg'
                        />
                        <input 
                            type="file" 
                            id='image' 
                            accept='image/*' 
                            hidden 
                            onChange={e => setImage(e.target.files[0])}
                        />

                        <div className='absolute hidden top-0 right-0 left-0 bottom-0 bg-black/40 rounded-full group-hover:flex items-center justify-center cursor-pointer transition-all'>
                            <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z' />
                            </svg>
                        </div>
                    </div>
                </label>
            </div>

            {image && (
                <button 
                    onClick={updateImage}
                    className='mt-2 flex items-center px-4 py-2 gap-2 bg-primary hover:bg-primary-dull text-white rounded-lg font-medium transition-all shadow-sm hover:shadow-md cursor-pointer transform hover:scale-105'
                >
                    <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd'/>
                    </svg>
                    Save
                </button>
            )}

            <p className='mt-3 text-base font-semibold text-gray-900 max-md:hidden'>{user?.name || 'Owner'}</p>
            <p className='text-xs text-gray-500 max-md:hidden mb-6'>Administrator</p>

            <div className='w-full px-3'>
                {ownerMenuLinks.map((link, index) => (
                    <NavLink 
                        key={index} 
                        to={link.path} 
                        className={`relative flex items-center gap-3 w-full px-4 py-3.5 mt-1 rounded-lg transition-all group ${
                            link.path === location.pathname 
                            ? 'bg-primary text-white shadow-lg' 
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        <img 
                            src={link.path === location.pathname ? link.coloredIcon : link.icon} 
                            alt={link.name} 
                            className={`w-5 h-5 ${link.path === location.pathname ? '' : 'opacity-80'}`}
                        />
                        <span className='max-md:hidden font-medium'>{link.name}</span>
                        {link.path === location.pathname && (
                            <div className='absolute right-2 w-2 h-2 rounded-full bg-white'></div>
                        )}
                    </NavLink>
                ))}
            </div>
        </div>
    )
}

export default Sidebar