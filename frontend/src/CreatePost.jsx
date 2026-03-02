import { useState } from "react";



export default function CreatePost( {id, isOpen, addNewComment, addNewPost, type} ){
    const [inputValue, setInputValue] = useState("");

    const [postTitle, setPostTitle] = useState("");
    const [postDesc, setPostDesc] = useState("");

    function submitPost(){
        if(type == "c"){
            addNewComment(inputValue, id);
            setInputValue("");
        }
        else if(type == "p"){
            addNewPost(postTitle, postDesc);
            setPostTitle("");
            setPostDesc("");
        }

    }

    if(isOpen){
        if(type === "c"){
            return <div className="flex gap-4">
                <label className="border-2 rounded-md"><input id="comment" name="comment" aria-label="comment" value={inputValue} onChange={(e) => setInputValue(e.target.value)}></input></label>
                <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1"onClick={submitPost}>Post</button>
            </div>
        }
        else if(type === "p"){
            return <div className="flex flex-col border rounded-md">
                    <p className="text-xl">Title</p>
                    <label className="border-1 rounded-md"><input id="post" name="post" aria-label="title" value={postTitle} onChange={(e) => setPostTitle(e.target.value)}></input></label>
                    <p className="text-xl">Description</p>
                    <label className="border-1 rounded-md"><input id="post2" name="post2" aria-label="description" value={postDesc} onChange={(e) => setPostDesc(e.target.value)}></input></label>

                <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800" onClick={submitPost}>Post</button>
            </div>
        }


    }



}
