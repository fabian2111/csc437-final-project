
import { useState } from "react";
import Header from "./Header";

import CreatePost from "./CreatePost";
import Post from "./Post";
import useFetch from "./useFetch";


export default function Forum(authToken){

    const [forumList, isFetching, errorData, setForumList] = useFetch("forum", authToken)
    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);

     function updateComments( comments, id ){
      const postListClone = [ ...forumList];
      for(const post of postListClone){
        if(post._id == id){
          console.log("comments update")
          post.comments = comments;
        }
      }
      setForumList(postListClone);
      setOpenState(false);
      setActiveId(-1);
    }

    function updatePosts(newPost){
      const postListClone = [...forumList, newPost];
      setForumList(postListClone)
      setOpenState(false);
    }


    function updateList(newPost, newComments, postId, type){
      if(type == "p"){
        updatePosts(newPost);
      }
      else if(type == "c"){
        updateComments(newComments, postId);
      }
    }


    function AddPosts({postlist}){
      return postlist.map(post => Post({post}, isOpen, setOpenState, activeId, setActiveId, authToken, updateList) );
     }


    return <>

        <div className="flex justify-between">
        <h1 className="text-3xl">Forum</h1>
        <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => {setOpenState(!isOpen); setActiveId(-1)}}>New Post</button>
        </div>

        <div className="flex justify-center">
            {activeId == -1 && <CreatePost isOpen={isOpen} updateList={updateList} type={"forum"} authToken={authToken}></CreatePost>}
        </div>

        {isFetching && <p>Loading...</p>}
        <div aria-live="polite">
          {errorData != "" && <p>{errorData}</p>}
       </div>

        <AddPosts postlist={forumList}></AddPosts>

    </>


}
