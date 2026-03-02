
import { useState } from "react";
import Header from "./Header";
import Post from "./Post";

export default function Profile(){

    const YOUR_POSTS = [
        {id: 0, title: "Is it worth it to buy a used car instead of a new one?", description: "I need a new car but I don't want to spend too much money", comments: ["Sample comment"], type: "p"},
        {id: 1, title: "My tips on saving money", description: "I often use deals on apps when ordering food or buying other things.", comments: [""], type: "p"},
        {id: 2, title: "How do other people manage their own money?", description: "I'm trying to figure out different ways that I can manage my own money.", comments: [""], type: "p"}
    ]

    const [isOpen, setOpenState] = useState(false);
    const [activeId, setActiveId] = useState(-1);
    const [postList, setPostList] = useState(YOUR_POSTS);


    function addNewComment( comment, id ){
      const forumListClone = [ ...postList];
      forumListClone[id].comments.push(comment);
      setPostList(forumListClone);
      setOpenState(false);
      setActiveId(null);
    }

    function AddPosts({postlist}){
      return postlist.map(post => Post({post}, isOpen, setOpenState, activeId, setActiveId, addNewComment) );
     }

    return <>

        <h1 className="text-3xl">Your Profile</h1>
        <h2 className="text-2xl">Your posts</h2>
        {/* Forum */}

        <AddPosts postlist={postList}></AddPosts>


    </>


}
