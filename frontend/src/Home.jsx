
import { useState } from 'react'
import CreatePost from './CreatePost.jsx';
import Post from './Post.jsx';
import useFetch from './useFetch.jsx';

export default function Home(authToken){

    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);


    const [postList, isFetching, errorData, setPostList] = useFetch("home", authToken)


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
      if(type == "p"){
        updatePosts(newPost);
      }
      else if(type == "c"){
        updateComments(newComments, postId);
      }
    }

     function AddPosts({postlist}){
      return postlist.map(post => {
        console.log(post);
        return Post({post}, isOpen, setOpenState, activeId, setActiveId, authToken, updateList)} );
    }

    console.log(postList)

    return (
        <>
          <h1 className="text-3xl">Welcome</h1>

          <div className="flex justify-between">
            <h2 className="text-2xl">Feed:</h2>
            <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => {setOpenState(!isOpen); setActiveId(-1)}}>New Post</button>
          </div>

          {isFetching && <p>Loading...</p>}


          <div aria-live="polite">
            {errorData != "" && <p>{errorData}</p>}
          </div>
          <div className="flex flex-col gap-1 mr-1 ml-1 sm:items-center">
           {(activeId == -1) && <CreatePost isOpen={isOpen} authToken={authToken} type="home" updateList={updateList}></CreatePost>}

            <AddPosts postlist={postList} ></AddPosts>

          </div>

        </>
    );
  }
