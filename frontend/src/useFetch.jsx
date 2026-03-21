import {useState, useEffect} from "react";

export default function useFetch(type, authToken){

    const [postData, setPostData] = useState([]);
    const [isFetching, setFetchState] = useState(true);
    const [errorData, setErrorData] = useState("");


    useEffect( () => {
        async function getData(){
            try{
                let link;
                if(type === "home"){
                    link = "/api/posts/home";
                }
                else if(type === "forum"){
                    link = "/api/posts/forum";
                }
                else if(type === "finances"){
                    link = "/api/goals"
                }
                else if(type === "profile"){
                    link = "/api/posts/profile"
                }

                // console.log(posts)
                // console.log(authToken.authToken)

                // const response = await fetch("/api/posts", {
                const response = await fetch(link, {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${authToken.authToken}`
                    },

                })

                if(!response.ok){
                    throw new Error(`Error: HTTP ${response.status} ${response.statusText}`);
                }
                const result = await response.json();

                setPostData(result);



            } catch(error) {
                console.error(error.message);
                setErrorData(error.message);
                setPostData([])
            } finally {
                setFetchState(false);
            }
        }

        getData()

    }, [])

    return [postData, isFetching, errorData, setPostData];

}
