

import { useState } from "react"
import CreatePost from "./CreatePost.jsx"
import Header from "./Header"
import AddPosts from "./Post.jsx"
import Post from "./Post.jsx"
import useFetch from "./useFetch.jsx"

export default function Finances(authToken){

    const TRACKER_LIST = [
        { key: 0, title: "Fast food:", amount: 100, type: "g"},
        { key: 1, title: "Gas:", amount: 150, type: "g"},
        { key: 2, title: "Electricity:", amount: 300, type: "g"},
        { key: 3, title: "Groceries:", amount: 250, type: "g"},
        { key: 4, title: "Car:", amount: 300, type: "g"},
        { key: 5, title: "Phone:", amount: 100, type: "g"},
        { key: 6, title: "Misc1:", amount: 300, type: "g"},
        { key: 7, title: "Misc2:", amount: 50, type: "g"},
        { key: 8, title: "Misc3:", amount: 200, type: "g"}
    ]

    // const GOAL_LIST = [
    //     // { key: 9, title: "Vacation", amount: "300 out of $1500", type: "g"},
    //     // { key: 10, title: "New Car", amount: "1000 out of $15000", type: "g"},
    //     // { key: 11, title: "PS5", amount: "50 out of $500", type: "g"}
    //     ]

    const [isOpen, setOpenState] = useState(false);

    //const [trackerList, setTrackerList] = useState(TRACKER_LIST);

    const [trackerList, isFetching, errorData, setTrackerList] = useFetch("finances", authToken)

    //  const [goalList, setGoalList] = useState(GOAL_LIST);

    const [postType, setPostType] = useState(null);


    function updateList(newTracker){
      const postListClone = [...trackerList, newTracker];
      setTrackerList(postListClone)
      setOpenState(false);
    }

    function totalSpending(trackerList){
        let total = 0;
        for(const tracker of trackerList){
            total += parseInt(tracker.amount);
        }
        return total;
    }

    function AddPosts({postlist}){

        return postlist.map(post => { return <div className="border-3 rounded-md p-2">
             <p className="text-xl">{post.title}</p>
            <p>${post.amount}</p>
            </div>})
      //return postlist.map(post => Post({post}, isOpen, setOpenState) );
     }


    //  console.log(trackerList)

    return <>
        {errorData != "" && <p>{errorData}</p>}
        <div className="flex flex-col sm:flex-row sm:justify-between">
            <h1 className="text-3xl">Your Trackers:</h1>
            <button className="p-2 border rounded-md min-w-3xs text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => setOpenState(!isOpen)}>Add</button>
        </div>



        { isOpen && <div className="flex justify-center gap-4">
            {/* <div> */}
                {/* <p className="text-xl">Select a option:</p> */}
                {/* <div>
                    <label htmlFor="post1">Tracker</label>
                    <input type="radio" id="post1" name="postType" value="tracker" onChange={() => setPostType("tracker")}/>
                </div> */}
                {/* <div>
                    <label htmlFor="post2">Goal</label>
                    <input type="radio" id="post2" name="postType" value="goal" onChange={() => setPostType("goal")}/>
                </div> */}
            {/* </div> */}

            <div className="flex flex-col flex-wrap max-w-3xs">
                <p>Enter a title and a spending amount(in dollars) for description</p>
                <CreatePost isOpen={isOpen} type={"goals"} updateList={updateList} authToken={authToken}></CreatePost>
            </div>

        </div>}

        <div className="flex flex-col-reverse gap-3">

            {isFetching && <p>Loading...</p>}
            {errorData != "" && <p>{errorData}</p>}

            <div className="flex flex-col gap-3 md:grid md:grid-cols-3">
                <AddPosts postlist={trackerList}></AddPosts>
            </div>

            {(trackerList.length == 0) && <p>You have no trackers. Add some trackers!</p>}

            {/* Big total */}
            <div className="border-2 rounded-md max-h-xl">
                <p className="text-xl">Total Spending per Month:</p>
                <p className="text-3xl">${totalSpending(trackerList)}</p>
            </div>
        </div>

        {/* Goals */}
        {/* <div>
            <p className="text-xl">Your Goals:</p>
            <AddPosts postlist={trackerList}></AddPosts>
        </div> */}


    </>

}
