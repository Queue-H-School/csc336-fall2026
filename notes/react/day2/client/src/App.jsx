import {useState} from 'react'
import {useEffect} from 'react'

function App() {
    const [foods, setFoods] = useState([]);

    useEffect(() => {
        loadFoods();
    }, []);

    async function loadFoods() {
        let res = await fetch("/foods");
        let foods = await res.json();
        setFoods(foods);
    }

    async function foodClick() {
        let res = await fetch("/foods?meal=dessert");
        let foods = await res.json();
        console.log(foods);
    }

    return (
        <>
            <button onClick={buttonClick}>Click</button>

            <ul>
                {foods.map((food) => (<li>{food.name}</li>))}
            </ul>

            <button onClick={foodClick}>Food</button>
        </>
    );
}

export default App;
