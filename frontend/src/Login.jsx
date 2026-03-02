import { useState } from "react"
import { Link } from "react-router";

export default function Login(){
    const [userName, setUserName] = useState("");
    const [password, setPassWord] = useState("");

    function handleLogin(){
        setUserName("");
        setPassWord("");

    }

    return <div className="flex flex-col items-center gap-2 ">

        <div className="flex flex-col items-center justify-center gap-2 min-w-screen min-h-screen absolute">
            <h1 className="text-3xl">Login</h1>
            <label>
                Username:
                <input className="border-1 rounded-md" value={userName} onChange={(e) => setUserName(e.target.value)}></input>
            </label>
            <label>
                Password:
                <input className="border-1 rounded-md" value={password} onChange={(e) => setPassWord(e.target.value)}></input>
            </label>
            <Link to="/Profile"><button onClick={handleLogin} className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md p-2">Log in</button></Link>
        </div>

        </div>



}
