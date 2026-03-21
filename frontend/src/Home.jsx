
import { useState } from 'react'
import CreatePost from './CreatePost.jsx';
import Post from './Post.jsx';
import useFetch from './useFetch.jsx';

export default function Home(authToken){

    const INITIAL_POST_LIST = [
        { id: 0, title: "Just bought myself a new car!", description: "Thanks to saving my money I can afford a new car!", comments: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod.", "hello"], type: "p"},
        { id: 1, title: "Tips and Tricks on Saving your money", description: "Don't spend too much money on random stuff that you don't need", comments: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod."], type: "p"},
        { id: 2, title: "My savings towards a new car", description: "Current: 5000 out of $20000", comments: [""], type: "p"}
    ]

    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);
    //const [postList, setPostList] = useState(INITIAL_POST_LIST);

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
          {/* <h2 className="text-2xl">Your Goals:</h2> */}

        {/* Goals tab*/}
          {/* <div className="flex flex-col gap-1 sm:grid sm:grid-cols-3 m-1">
            <AddPosts postlist={GOAL_LIST}></AddPosts>
          </div> */}

          <div className="flex justify-between">
            <h2 className="text-2xl">Feed:</h2>
            <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => {setOpenState(!isOpen); setActiveId(-1)}}>New Post</button>
          </div>

          {isFetching && <p>Loading...</p>}

          {errorData != "" && <p>{errorData}</p>}
          <div className="flex flex-col gap-1 mr-1 ml-1 sm:items-center">
           {(activeId == -1) && <CreatePost isOpen={isOpen} authToken={authToken} type="home" updateList={updateList}></CreatePost>}

            <AddPosts postlist={postList} ></AddPosts>

          </div>

        </>
    );
  }
