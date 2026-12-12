import {useContext} from "react";
import {UserContext} from "./User.jsx";
import User from "./User.jsx";

function Header() {
    const user = useContext(UserContext);


    return (
        <>
            <div id="headerDiv">
                <div id="tileDiv">
                    <h1>LAST WEEK TONIGHT</h1>
                    <h2 className="redText">WITH JOHN OLIVER</h2>
                </div>
                <User></User>
            </div>

        </>
    );
}

export default Header;