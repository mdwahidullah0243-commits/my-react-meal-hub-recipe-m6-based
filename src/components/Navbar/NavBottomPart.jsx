import { FaHeart } from "react-icons/fa";


const NavBottomPart = () => {
    return (
        <div className="bg-base-100 py-3">
            <ul className="flex items-center justify-between w-10/12 mx-auto">
                <li className="flex items-center gap-2 text-lg font-bold text-slate-700 tracking-wider hover:text-[#F4796C] cursor-pointer">
                    <FaHeart className="text-[#F4796C]" /> MY RECIPETIN
                </li>
                <li className="text-lg font-bold text-slate-700 tracking-wider hover:text-[#F4796C] cursor-pointer">
                    MY COOKBOOKS!
                </li>
                <li className="text-lg font-bold text-slate-700 tracking-wider hover:text-[#F4796C] cursor-pointer">
                    RECIPES
                </li>
                <li className="text-lg font-bold text-slate-700 tracking-wider hover:text-[#F4796C] cursor-pointer">
                    BY CATEGORY
                </li>
                <li className="text-lg font-bold text-slate-700 tracking-wider hover:text-[#F4796C] cursor-pointer">
                    MY FOOD BANK
                </li>
                <li className="text-lg font-bold text-slate-700 tracking-wider hover:text-[#F4796C] cursor-pointer">
                    ABOUT
                </li>
            </ul>
        </div>
    );
};

export default NavBottomPart;