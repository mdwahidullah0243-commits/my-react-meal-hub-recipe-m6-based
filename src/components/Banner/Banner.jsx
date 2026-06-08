import chickenRiceRecipe from '../../assets/chicken-rice-recipe.png';

const Banner = () => {
    return (
        <div className='flex items-center gap-40'>
            <img className='h-160 w-180' src={chickenRiceRecipe} alt="" />

            <div className='space-y-5 flex flex-col items-center justify-center text-center text-white'>
                <h2 className='lora-font leading-10.5 text-3xl font-bold text-white'>
                    One-pot Portuguese <br /> Chicken and Rice
                </h2>

                <p className='text-lg font-medium italic'>Think – Nando’s!</p>

                <button className='btn h-auto text-white font-semibold tracking-wider py-3 px-6 bg-[#F4796C] rounded-full shadow-none border-none'>
                    GET THE RECIPE
                </button>
            </div>
        </div>
    );
};

export default Banner;