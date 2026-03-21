import { useState } from "react";

export default function CreateComment({authToken, postId, updateList}){
    const [comDesc, setComDesc] = useState("");
    const [errorData, setErrorData] = useState("");

    async function submitComment(){
        setErrorData("");
        console.log(comDesc)
        const response = await fetch(`/api/posts/${postId}/comments`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${authToken.authToken}`
            },
            // body: JSON.stringify( { comment: comDesc, postId: postId } )
            body: JSON.stringify( { comment: comDesc } )
        })
        if(response.ok){
            console.log("created new comment");
            const newComments = await response.json();
            console.log(newComments);
            updateList(null, newComments, postId, "c");
        }
        else {
            console.log("failed to create comment");
            setErrorData(`${response.status}, ${response.statusText}`);

        }

        setComDesc("");

    }

    return <div className="flex gap-4">

                <div aria-live="polite">
                        {errorData != "" && <p>{errorData}</p>}
                     </div>
                <label className="border-2 rounded-md"><input id="comment" name="comment" aria-label="comment" value={comDesc} onChange={(e) => setComDesc(e.target.value) }></input></label>
                <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={submitComment}>Post</button>
            </div>


}
