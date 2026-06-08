import { FaPlus } from 'react-icons/fa';
import ReactPlayer from 'react-player'

const FoodDetails = ({ myFood, setIsFoods }) => {
    const { strMealThumb, strMeal, strInstructions, strYoutube } = myFood;

    const handleBackToFoods = () => {
        setIsFoods(true);
    };

    return (
        <div>
            <div className='bg-[#F0F0F0] py-10 flex justify-center items-center gap-20'>
                <div className='space-y-3'>
                    <button onClick={handleBackToFoods} className='btn px-5 bg-[#183354] text-white shadow-none rounded-full'>Back to Foods</button>

                    <div className='relative'>
                        <img className='size-100 rounded-xl' src={strMealThumb} alt="" />
                        <div className='absolute inset-0 bg-[#18171754]'></div>
                    </div>
                </div>

                <div className='space-y-6'>
                    <div className='space-y-4 flex flex-col items-center'>
                        <h2 className='text-[#2A2A2A] text-3xl font-bold'>
                            {strMeal}
                        </h2>

                        <button className='bg-[#2a5b0edc] hover:bg-[#2A5B0E] text-lg font-medium text-white flex items-center gap-3 px-5 py-2 rounded-full'>
                            <FaPlus /> Save recipe
                        </button>
                    </div>

                    <div className='grid grid-cols-2 gap-5'>
                        <div className='border-2 border-slate-700 rounded-xl px-20 py-8 flex justify-center font-bold'>
                            Serves 4
                        </div>

                        <div className='border-2 border-slate-700 rounded-xl px-20 py-8 flex justify-center font-bold'>
                            Easy
                        </div>

                        <div className='border-2 border-slate-700 rounded-xl px-20 py-8 flex justify-center items-center gap-2'>
                            <span>Prep:</span>
                            <span className='font-bold'>5 mins</span>
                        </div>

                        <div className='border-2 border-slate-700 rounded-xl px-20 py-8 flex justify-center items-center gap-2'>
                            <span>Cook:</span>
                            <span className='font-bold'>15 mins</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className='border-2 border-slate-400 rounded-xl p-7 w-8/12 mx-auto space-y-5 mt-10'>
                <h2 className='text-slate-800 text-3xl font-bold border-b-2 border-slate-400 pb-2'>
                    Method
                </h2>

                <p className='font-inter font-medium'>
                    {strInstructions}
                </p>
            </div>

            <div className='w-8/12 mx-auto space-y-5 flex flex-col mt-10'>
                <h2 className='text-3xl text-left font-bold font-inter text-slate-800'>
                    Recipe Shows
                </h2>

                <ReactPlayer
                    src={strYoutube}
                    width={600}
                    height={300}
                    config={{
                        youtube: {
                            color: 'white',
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default FoodDetails;