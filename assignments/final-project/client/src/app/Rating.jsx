import {useRef} from "react";

function Rating({submitRating, userRating}) {
    // to make it easier to grab it from the dom later
    const inputRef = useRef(null);

    async function getRating(e) {
        return inputRef.current.valueAsNumber;
    }

    return (
        <>
            <div className="epRatingDiv inputDiv">
                <p>Your Rating:</p>
                <input ref={inputRef} type="number" className="userRatingInput" min="0" max="10"
                       placeholder={userRating}/>
                <p>out of 10</p>
                <button onClick={() => submitRating(getRating())}>Submit</button>
            </div>
        </>
    );
}

export default Rating;