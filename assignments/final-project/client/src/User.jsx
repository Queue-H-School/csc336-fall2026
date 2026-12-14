function User({submitName, isLoggedIn, nameSubmitted}) {


    function getName() {
        return document.getElementById("userNameInput").value;
    }

    if (isLoggedIn) {
        return (
            <div id="userDiv">
                <p>Hello, {nameSubmitted}!</p>
            </div>
        );
    } else {
        return (
            <div id="userDiv" className="inputDiv">
                <p>Please enter your name:</p>
                <input type="text" id="userNameInput"/>
                <button onClick={() => submitName(getName())}>Submit</button>
            </div>
        );
    }
}

export default User;