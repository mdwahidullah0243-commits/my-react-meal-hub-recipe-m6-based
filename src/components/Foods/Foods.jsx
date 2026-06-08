import { useEffect, useState } from "react";
import Food from "../Food/Food";

const Foods = ({ setMyFood, setIsFoods }) => {
    const [loading, setLoading] = useState(false);
    const [foods, setFoods] = useState([]);

    useEffect(() => {
        const fetchFoodsData = async () => {
            setLoading(true);

            const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
            const data = await res.json();

            setFoods(data.meals);
            setLoading(false);
        }

        fetchFoodsData();

    }, []);

    if (loading) {
        return <p className="text-center text-xl font-bold">Foods data is loading...</p>
    }

    return (
        <div className="mt-20 w-11/12 mx-auto space-y-10">
            <h2 className="text-[#183354] text-5xl font-bold">
                what i'm craving right now
            </h2>

            <div className="grid grid-cols-3 gap-5">
                {
                    foods.map(food => <Food key={food.idMeal} food={food} setMyFood={setMyFood} setIsFoods={setIsFoods} />)
                }
            </div>
        </div>
    );
};

export default Foods;