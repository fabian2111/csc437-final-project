import { useState } from "react";



export default function CreatePost( {id, isOpen, updateList, type, authToken} ){
    const [inputValue, setInputValue] = useState("");

    const [postTitle, setPostTitle] = useState("");
    const [postDesc, setPostDesc] = useState("");

    async function submitPost(){
        // if(type == "c"){
        //     addNewComment(inputValue, id);
        //     setInputValue("");
        // }
        // else if(type == "p"){

            let link;
            if(type == "home"){
                link = "/api/posts/home"
            }
            else if(type == "forum"){
                link = "/api/posts/forum"
            }
            else if (type == "goals"){
                link = "/api/goals"
            }


            const response = await fetch(link, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${authToken.authToken}`
                },
                body: JSON.stringify( {title: postTitle, description: postDesc})
            })

            if(response.ok){
                console.log("created new post");
                const newPost = await response.json();
                if(type == "goals"){
                    updateList(newPost[0]);
                }
                else{
                    updateList(newPost[0], null, null, "p");
                }

            }


            //addNewPost(postTitle, postDesc);
            setPostTitle("");
            setPostDesc("");
        // }

    }

    if(isOpen){
        // if(type === "c"){
            // return <div className="flex gap-4">
            //     <label className="border-2 rounded-md"><input id="comment" name="comment" aria-label="comment" value={inputValue} onChange={(e) => setInputValue(e.target.value)}></input></label>
            //     <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1"onClick={submitPost}>Post</button>
            // </div>
        // }
        // else if(type === "p"){
            return <div className="flex flex-col border rounded-md">
                    <p className="text-xl">Title</p>
                    <label className="border-1 rounded-md"><input id="post" name="post" aria-label="title" value={postTitle} onChange={(e) => setPostTitle(e.target.value)}></input></label>
                    <p className="text-xl">Description</p>
                    <label className="border-1 rounded-md"><input id="post2" name="post2" aria-label="description" value={postDesc} onChange={(e) => setPostDesc(e.target.value)}></input></label>

                <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800" onClick={submitPost}>Post</button>
            </div>
        // }


    }



}
