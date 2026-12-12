import {useState, useEffect, createContext} from "react";

export const UserContext = createContext({});

function User() {
    const [name, setName] = useState("");
    const [user, setUser] = useState({});

    useEffect(() => {
        if (name.length > 0) {
            setName(name);
            loadUser();
        }
    }, [name]);


    async function getName(e) {
        let n = document.getElementById("userNameInput").value;
        setName(n);
    }

    async function loadUser() {
        console.log(name);
        let res = await fetch("/lwt-users/" + name, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            }
        });
        setUser(await res.json());
    }

    //             <UserContext.Provider value={{user, setUser}}><User/></UserContext.Provider>


    return (
        <div id="userDiv" className="inputDiv">
            <p>Please enter your name:</p>
            <input type="text" id="userNameInput"/>
            <button onClick={getName}>Submit</button>
        </div>
    );
}

export default User;