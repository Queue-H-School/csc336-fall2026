import {useState, useEffect} from 'react';
import FoodItem from './FoodItem.jsx';

function App() {
    const [foods, setFoods] = useState([]);
    const [count, setCount] = useState(0);

    useEffect(() => {
        loadFoods();
        loadCount();
    }, []);


    async function loadFoods() {
        let res = await fetch("/foods");
        let foods = await res.json();
        setFoods(foods);
    }

    async function loadCount() {
        let res = await fetch("/count?getValue=true");
        let count = await res.json();
        setCount(count);
    }

    async function countClick(e) {
        let res = await fetch("/count");
        let count = await res.json();
        setCount(count);
    }

    async function foodClick() {
        let res = await fetch("/foods");
        let foods = await res.json();
        setFoods(foods);
    }

    async function removeFoodbyName(name) {
        // remove food called name
        // remove setFoods
        let remainingFoods = foods.filter(food => food.name !== name);
        setFoods(remainingFoods);
    }

    return (
        <>
            <button onClick={countClick}>Count</button>
            <p>Count: {count}</p>

            <button onClick={foodClick}>Food</button>
            <ul>
                {foods.map((food) => (<FoodItem food={food} removeFood={removeFoodbyName}></FoodItem>))}
            </ul>


        </>
    );
}

export default App;
