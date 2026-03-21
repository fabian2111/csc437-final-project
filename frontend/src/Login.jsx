import React, { useActionState } from "react";
//import { MainLayout } from "./MainLayout.jsx";
//import "./LoginPage.css";
import { Link } from "react-router";
import { useNavigate } from "react-router";

export default function Login( { isRegistering, setAuthToken } ) {
    const emailInputId = React.useId();
    const usernameInputId = React.useId();
    const passwordInputId = React.useId();

    const navigate = useNavigate();

    async function registerUser(username, email, password){
        const response = await fetch("/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            })
            return response;
    }

    async function loginUser(username, password){
        const response = await fetch("/api/auth/tokens", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        return response;


    }

    const [result, submitAction, isPending] = useActionState(
        async (previousState, formData) => {
            const email = formData.get("email");
            const username = formData.get("username");
            const password = formData.get("password");

            if(!username || !password || (isRegistering && !email)){
                return {
                    type: "error",
                    message: `Email, username, and password cannot be empty`,
                };
            }



            if(isRegistering){
                const response = await registerUser(username, email, password);
                if(response.status === 201){
                    console.log("Successfully created account");
                    const token = await response.json().then(res => res.token)
                    setAuthToken(token);
                    navigate("/");
                }
                else if(response.status === 409){
                    console.log("Username already taken")
                    return {
                        type: "error",
                        message: "Username already taken"
                    }
                }

                return {
                    type: "success",
                    message: "Successfully created an account"
                }

            }
            else{
                const response = await loginUser(username, password);

                if(response.status === 200){
                    const token = await response.json().then(res => res.token)

                    setAuthToken(token);
                    navigate("/");
                    return {
                        type: "success",
                        message: "Successfully logged in"
                    }
                }
                else if(response.status === 401){
                    console.log("Incorrect username or password");
                    return {
                        type: "error",
                        message: "Incorrect username or password"
                    }
                }
            }

        },
        null
    )


    //if(isRegistering){
         return (
        <>
            { isRegistering ? <h2 className="text-3xl">Register a new account</h2> : <h2 className="text-3xl">Log in</h2>}
            {( result && result.type === "success") && <p className={`message ${result.type}`}>{result.message}</p>}
            <div aria-live="polite">
                {(result && result.type) === "error" && result.message}
            </div>
            {isPending && <p>Loading...</p>}
            <form className="flex flex-col" action={submitAction}>

                {isRegistering && <>
                <label htmlFor={emailInputId}>Email</label>
                <input id={emailInputId} name={"email"} required disabled={isPending} className="border max-w-40 rounded-md"/>
                </>}

                <label htmlFor={usernameInputId} >Username</label>
                <input id={usernameInputId} name={"username"} required disabled={isPending} className="border max-w-40 rounded-md"/>

                <label htmlFor={passwordInputId}>Password</label>
                <input id={passwordInputId} name={"password"} type="password" required disabled={isPending} className="border max-w-40 rounded-md"/>

                <input type="submit" value="Submit" disabled={isPending} className="border max-w-40 rounded-md mt-3 text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800"/>
            </form>

            {isRegistering &&  <div className="flex flex-col">
                <p>Already have an account?</p>
                <Link to="/login">Login here</Link>
            </div>}

            {!isRegistering && <div className="flex flex-col gap-1">
                <p>Don't have an account?</p>
                <Link to="/register" className="">Register here</Link>
            </div>}
        </>
    );
}




// import { useState } from "react"
// import { Link } from "react-router";

// export default function Login(){
//     const [userName, setUserName] = useState("");
//     const [password, setPassWord] = useState("");

//     function handleLogin(){
//         setUserName("");
//         setPassWord("");

//     }

//     return <div className="flex flex-col items-center gap-2 ">

//         <div className="flex flex-col items-center justify-center gap-2 min-w-screen min-h-screen absolute">
//             <h1 className="text-3xl">Login</h1>
//             <label>
//                 Username:
//                 <input className="border-1 rounded-md" value={userName} onChange={(e) => setUserName(e.target.value)}></input>
//             </label>
//             <label>
//                 Password:
//                 <input className="border-1 rounded-md" value={password} onChange={(e) => setPassWord(e.target.value)}></input>
//             </label>
//             <Link to="/Profile"><button onClick={handleLogin} className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md p-2">Log in</button></Link>
//         </div>

//         </div>
// }
