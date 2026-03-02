
import { useState } from "react";
import Header from "./Header";

import CreatePost from "./CreatePost";
import Post from "./Post";


export default function Forum(){

    const FORUM_POSTS = [
        {key: 0, title: "How should I use my savings?", description: "I need help in using my savings since I don't know what to use it on.", comments: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod."], type: "p"},
        {key: 1, title: "How do interest rates work?", description: "I am trying to buy a car but I don't know what interest is.", comments: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod.", "hello", "comment3"], type: "p"},
        {key: 2, title: "Is buying a house worth it?", description: "I want to buy a house but I don't know the benefits of owning one.", comments: [""], type: "p"}
    ]

    const [forumList, setForumList] = useState(FORUM_POSTS);
    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);


    function addNewComment( comment, key ){
      const forumListClone = [ ...forumList];
      forumListClone[key].comments.push(comment);
      setForumList(forumListClone);
      setOpenState(false);
      setActiveId(null);
    }

    function addNewPost(postTitle, postDesc){
      const newPost = {key: forumList.length, title: postTitle, description: postDesc, comments: [""], type: "p"};
      const postListClone = [ ...forumList, newPost];
      setForumList(postListClone);
      setOpenState(false);
    }

    function AddPosts({postlist}){
      return postlist.map(post => Post({post}, isOpen, setOpenState, activeId, setActiveId, addNewComment) );
     }


    return <>

        <div className="flex justify-between">
        <h1 className="text-3xl">Forum</h1>
        <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => {setOpenState(!isOpen); setActiveId(-1)}}>New Post</button>
        </div>

        <div className="flex justify-center">
            {activeId == -1 && <CreatePost isOpen={isOpen} addNewPost={addNewPost} type={"p"}></CreatePost>}
        </div>
        <AddPosts postlist={forumList}></AddPosts>

    </>


}
