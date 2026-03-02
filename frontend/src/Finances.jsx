

import { useState } from "react"
import CreatePost from "./CreatePost.jsx"
import Header from "./Header"
import AddPosts from "./Post.jsx"
import Post from "./Post.jsx"

export default function Finances(){

    const TRACKER_LIST = [
        { key: 0, title: "Fast food:", description: 100, type: "g"},
        { key: 1, title: "Gas:", description: 150, type: "g"},
        { key: 2, title: "Electricity:", description: 300, type: "g"},
        { key: 3, title: "Groceries:", description: 250, type: "g"},
        { key: 4, title: "Car:", description: 300, type: "g"},
        { key: 5, title: "Phone:", description: 100, type: "g"},
        { key: 6, title: "Misc1:", description: 300, type: "g"},
        { key: 7, title: "Misc2:", description: 50, type: "g"},
        { key: 8, title: "Misc3:", description: 200, type: "g"}
    ]

    const GOAL_LIST = [
        { key: 9, title: "Vacation", description: "300 out of $1500", type: "g"},
        { key: 10, title: "New Car", description: "1000 out of $15000", type: "g"},
        { key: 11, title: "PS5", description: "50 out of $500", type: "g"}
        ]

    const [isOpen, setOpenState] = useState(false);

    const [trackerList, setTrackerList] = useState(TRACKER_LIST);
    const [goalList, setGoalList] = useState(GOAL_LIST);

    const [postType, setPostType] = useState(null);


    function addNewGoal(postTitle, postDesc){

        if(postType === "tracker"){
            const newTracker = {title: postTitle, description: parseInt(postDesc), type: "g"};
            const newTrackerList = [ ...trackerList, newTracker];
            setTrackerList(newTrackerList);
        }
        else if(postType === "goal"){
            const newGoal = {title: postTitle, description: postDesc, type: "g"};
            const newGoalList = [ ...goalList, newGoal];
            setGoalList(newGoalList);
        }
        setOpenState(false);
        setPostType(null);
    }

    function totalSpending({trackerList}){
        let total = 0;
        for(const tracker of trackerList){
            total += tracker.description;
        }
        return total;
    }

    function AddPosts({postlist}){
      return postlist.map(post => Post({post}, isOpen, setOpenState) );
     }


    return <>

        <div className="flex flex-col sm:flex-row sm:justify-between">
            <h1 className="text-3xl">Your Trackers:</h1>
            <button className="p-2 border rounded-md min-w-3xs text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => setOpenState(!isOpen)}>Add</button>
        </div>



        { isOpen && <div className="flex justify-center gap-4">
            <div>
                <p className="text-xl">Select a option:</p>
                <div>
                    <label htmlFor="post1">Tracker</label>
                    <input type="radio" id="post1" name="postType" value="tracker" onChange={() => setPostType("tracker")}/>
                </div>
                <div>
                    <label htmlFor="post2">Goal</label>
                    <input type="radio" id="post2" name="postType" value="goal" onChange={() => setPostType("goal")}/>
                </div>
            </div>

            <div className="flex flex-col flex-wrap max-w-3xs">
                <p>Enter a title and a goal/spending (in dollars) amount for description</p>
                <CreatePost isOpen={isOpen} type={"p"} addNewPost={addNewGoal}></CreatePost>
            </div>

        </div>}

        <div className="flex flex-col-reverse gap-3">
            <div className="flex flex-col gap-3 md:grid md:grid-cols-3">
                <AddPosts postlist={trackerList}></AddPosts>
            </div>

            {/* Big total */}
            <div className="border-2 rounded-md max-h-xl">
                <p className="text-xl">Total Spending per Month:</p>
                <p className="text-3xl">${totalSpending({trackerList})}</p>
            </div>
        </div>

        {/* Goals */}
        <div>
            <p className="text-xl">Your Goals:</p>
            <AddPosts postlist={goalList}></AddPosts>
        </div>


    </>

}
