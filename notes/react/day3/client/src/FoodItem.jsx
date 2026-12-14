import {useState, useEffect} from 'react'

function FoodItem({food, removeFood}) {
    const [count, setCount] = useState(0);

    function removeClicked() {
        removeFood(food.name);
    }


    return (
        <li>Food: {food.name}
            <button onClick={removeClicked}>Remove</button>
        </li>
    );
}

export default FoodItem;