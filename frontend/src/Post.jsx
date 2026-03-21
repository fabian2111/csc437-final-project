import CreateComment from "./CreateComment";
import CreatePost from "./CreatePost";



export default function Post({post}, isOpen, setOpenState, activeId, setActiveId, authToken, updateList){

    function AddComments({ comments }){
            return comments.map( comment => {
                return <p className="border-1 rounded-sm">{comment}</p>;
            }  )
        }

    // if(post.type == "g"){
    //     return <div className="border-3 rounded-md p-2">
    //     <p className="text-xl">{post.title}</p>
    //     <p>${post.description}</p>
    // </div>
    // }

    // else if(post.type == "home" || post.type == "forum"){
        return <div className="flex flex-col flex-wrap border-3 rounded-md sm:min-w-xl p-2">
            <div className="flex justify-between flex-wrap mr-1 mt-1 mb-1">
                <p className="text-xl">{post.title} by {post.userId}</p>
                <button className="text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md pl-1 pr-1" onClick={() => {
                    setOpenState(!isOpen); setActiveId(post._id);}}>Comment</button>
            </div>

            <div className="mt-3">
                <p>{post.description}</p>
            </div>



            <div className="flex flex-col gap-3 mt-3 border-t">
                <p>Comments</p>
                {/* {(activeId == post._id) && <CreatePost id={post._id} isOpen={isOpen} addNewComment={addNewComment} type={"c"}></CreatePost>} */}
                {((activeId == post._id) && isOpen) && <CreateComment authToken={authToken} postId={post._id} updateList={updateList}></CreateComment>}

                <AddComments comments={post.comments}></AddComments>
            </div>

        </div>



    // }

}
