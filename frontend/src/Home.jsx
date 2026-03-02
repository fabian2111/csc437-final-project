
import { useState } from 'react'
import Header from './Header.jsx'
//import AddPosts from './Post.jsx'
import CreatePost from './CreatePost.jsx';
import Post from './Post.jsx';
import Comment from './Comment.jsx';

//import AddPosts from './AddPosts.jsx';

//import { nanoid } from "nanoid";


export default function Home(){

    const GOAL_LIST = [
        { id: 3, title: "Vacation", description: "$300 out of $1500", type: "g"},
        { id: 4, title: "New Car", description: "$1000 out of $15000", type: "g"},
        { id: 5, title: "PS5", description: "$50 out of $500", type: "g"}
        ]

    const INITIAL_POST_LIST = [
        { id: 0, title: "Just bought myself a new car!", description: "Thanks to saving my money I can afford a new car!", comments: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod.", "hello"], type: "p"},
        { id: 1, title: "Tips and Tricks on Saving your money", description: "Don't spend too much money on random stuff that you don't need", comments: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod."], type: "p"},
        { id: 2, title: "My savings towards a new car", description: "Current: 5000 out of $20000", comments: [""], type: "p"}
    ]

    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);

    const [postList, setPostList] = useState(INITIAL_POST_LIST);


    function addNewComment( comment, id ){
      const postListClone = [ ...postList];
      postListClone[id].comments.push(comment);
      setPostList(postListClone);
      setOpenState(false);
      setActiveId(-1);
    }

    function addNewPost(postTitle, postDesc){
      const newPost = {id: postList.length, title: postTitle, description: postDesc, comments: [""], type: "p"};
      const postListClone = [ ...postList, newPost];
      setPostList(postListClone);
      setOpenState(false);
    }





     function AddPosts({postlist}){
      return postlist.map(post => Post({post}, isOpen, setOpenState, activeId, setActiveId, addNewComment) );
    }

    return (
        <>
          <h1 className="text-3xl">Welcome</h1>
          <h2 className="text-2xl">Your Goals:</h2>

        {/* Goals tab*/}
          <div className="flex flex-col gap-1 sm:grid sm:grid-cols-3 m-1">
            <AddPosts postlist={GOAL_LIST}></AddPosts>
          </div>

          <div className="flex justify-between">
            <h2 className="text-2xl">Feed:</h2>
            <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => {setOpenState(!isOpen); setActiveId(-1)}}>New Post</button>
          </div>

          <div className="flex flex-col gap-1 mr-1 ml-1 sm:items-center">
           {(activeId == -1) && <CreatePost isOpen={isOpen} addNewPost={addNewPost} type={"p"}></CreatePost>}

            <AddPosts postlist={postList} ></AddPosts>

          </div>

        </>
    );
  }
