
import { useState } from "react";
import { Link } from "react-router";

export default function Header(){
    const LINK_LIST = [
        { id: 0, link: "/", name: "Home"},
        { id: 1, link: "/Finances", name: "Finances"},
        { id: 2, link: "/Forum", name: "Forum"},
        { id: 3, link: "/Profile", name: "Profile"},
        { id: 4, link: "/Login", name: "Login"}
        ];

    const [isDark, setDarkMode] = useState(localStorage.getItem("darkmode"));

    if(isDark === null | isDark === "false"){
        setDarkMode(false);
        document.body.classList.remove("dark")
    }
    else if(isDark === "true"){
        setDarkMode(true)
        document.body.classList.add("dark")
    }



    function newLink({link, name}){
        return <Link to={link} className="font-bold pr-1 pl-1 text-xl">{name}</Link>
    }

    function AddLinks({linklist}){
        return linklist.map(link => newLink(link));
    }

    function handleDarkMode(){
        setDarkMode(!isDark);
        localStorage.setItem("darkmode", !isDark);
        if(!isDark == true){
            document.body.classList.add("dark");
        }
        else{
            document.body.classList.remove("dark");
        }
    }



    return <header className="p-4 border-b border-black">
            <nav className="flex justify-between gap-3 flex-wrap">
                <div className="flex flex-wrap">
                    <AddLinks linklist={LINK_LIST}></AddLinks>
                </div>
                <div className="flex gap-1">
                    <label>
                        <input id="switch" type="checkbox" name="Dark Mode" checked={isDark} onChange={() => handleDarkMode()} ></input>
                        Dark Mode
                    </label>
                </div>
            </nav>
        </header>



}
