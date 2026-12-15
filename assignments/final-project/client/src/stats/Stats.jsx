import {useParams} from "react-router";
import User from "./User.jsx";

function Stats() {
    let {user} = useParams();

    return (
        <>
            <User name={user}></User>
        </>
    );
}

export default Stats;