import { FaFacebookF, FaPinterestP, FaSearch, FaYoutube } from 'react-icons/fa';
import { LuInstagram } from 'react-icons/lu';
import tacos from '../../assets/tacos.png';

const NavTopPart = () => {
    return (
        <div className='bg-base-100'>
            <div className='w-10/12 mx-auto py-6 flex justify-between items-center'>
                <div className='flex items-center gap-5'>
                    <img className='w-10 h-10' src={tacos} alt="tacos logo" />
                    <h2 className='text-[#183354] text-5xl font-bold'>
                        recipe
                        <span className='text-[#F4796C] italic font-semibold'>tin</span>
                        eats
                    </h2>
                </div>

                <div className='flex items-center gap-10'>
                    <label className="input justify-between rounded-full px-5">
                        <input className='text-xl font-medium' type="search" required placeholder="Search Recipes..." />
                        <FaSearch className='text-[#F4796C] w-5 h-5' />
                    </label>

                    <div className='flex items-center gap-2'>
                        <div className='bg-slate-200 p-2 rounded-full hover:bg-[#183354] cursor-pointer'>
                            <LuInstagram className='w-6 h-6 hover:text-slate-300' />
                        </div>

                        <div className='bg-slate-200 p-2 rounded-full hover:bg-[#183354] cursor-pointer'>
                            <FaFacebookF className='w-6 h-6 hover:text-slate-300' />
                        </div>

                        <div className='bg-slate-200 p-2 rounded-full hover:bg-[#183354] cursor-pointer'>
                            <FaPinterestP className='w-6 h-6 hover:text-slate-300' />
                        </div>

                        <div className='bg-slate-200 p-2 rounded-full hover:bg-[#183354] cursor-pointer'>
                            <FaYoutube className='w-6 h-6 hover:text-slate-300' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavTopPart;