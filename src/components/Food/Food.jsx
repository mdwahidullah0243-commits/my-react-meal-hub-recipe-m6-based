
const Food = ({ food, setMyFood, setIsFoods }) => {
    const handleFood = () => {
        setMyFood(food);
        setIsFoods(false);
    };

    return (
        <div onClick={handleFood} className="relative cursor-pointer">
            <img className="" src={food.strMealThumb} alt="" />

            <div className="absolute inset-0"></div>

            <div className="absolute inset-0 bg-linear-to-t from-[#202020] from-0% to-[#24212104] to-50% hover:bg-[#e7e7e762] transition-all duration-200 flex items-end px-7 py-10">
                <h1 className="text-white text-3xl font-bold">
                    {food.strMeal}
                </h1>
            </div>
        </div>
    );
};

export default Food;