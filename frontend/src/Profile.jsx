
import { useState } from "react";
import Header from "./Header";
import Post from "./Post";
import useFetch from "./useFetch";

export default function Profile(authToken){

    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);
    //const [postList, setPostList] = useState(YOUR_POSTS);

    const [postList, isFetching, errorData, setPostList] = useFetch("profile", authToken)

    function updateComments( comments, id ){
      const postListClone = [ ...postList];
      for(const post of postListClone){
        if(post._id == id){
          console.log("comments update")
          post.comments = comments;
        }
      }
      setPostList(postListClone);
      setOpenState(false);
      setActiveId(-1);
    }

    function updatePosts(newPost){
      const postListClone = [...postList, newPost];
      setPostList(postListClone)
      setOpenState(false);
    }


    function updateList(newPost, newComments, postId, type){
      if(type === "p"){
        updatePosts(newPost);
      }
      else if(type === "c"){
        updateComments(newComments, postId);
      }
    }

    function AddPosts({postlist}){
      return postlist.map(post => Post({post}, isOpen, setOpenState, activeId, setActiveId, authToken, updateList));
     }

    return <>

        <h1 className="text-3xl">Your Profile</h1>
        <h2 className="text-2xl">Your posts</h2>

        {isFetching && <p>Loading...</p>}

        <div aria-live="polite">
            {errorData != "" && <p>{errorData}</p>}
        </div>


        <AddPosts postlist={postList}></AddPosts>
        {postList.length == 0 && <p>You have no posts</p>}


    </>


}
