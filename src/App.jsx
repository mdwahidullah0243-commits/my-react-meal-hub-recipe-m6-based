import { useState } from 'react';
import './App.css';
import Banner from './components/Banner/Banner';
import FoodDetails from './components/FoodDetails/FoodDetails';
import Foods from './components/Foods/Foods';
import Navbar from './components/Navbar/Navbar';

function App() {
  const [myFood, setMyFood] = useState(null);
  const [isFoods, setIsFoods] = useState(false);
  console.log({ myFood, isFoods });

  return (
    <>
      <header className='bg-[#183354]'>
        <Navbar />
        <Banner />
      </header>

      <main>
        {
          isFoods
            ?
            <Foods setMyFood={setMyFood} isFoods={isFoods} setIsFoods={setIsFoods} />
            :
            <div>
              {
                myFood
                  ? <FoodDetails myFood={myFood} setIsFoods={setIsFoods} />
                  : <Foods setMyFood={setMyFood} isFoods={isFoods} setIsFoods={setIsFoods} />
              }
            </div>
        }
      </main>
    </>
  )
}

export default App
