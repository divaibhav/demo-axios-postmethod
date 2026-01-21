import axios from "axios";
import { useEffect } from "react";

function CreatePost(){
//sent thew data, using axios and log the response
// rend successful if response is ok, otherwise un-successful

useEffect(()=>{
    console.log('useEffect');
    const sendPost = async ()=>{
        const url = 'https://jsonplaceholder.typicode.com/posts';
        const userId = 1;
        const title = 'Lucky to have you';
        const body = 'Lucky to have you Lucky to have you Lucky to have you';

        const requestData = {
            userId : {userId},
            title : {title},
            body:{body}
        }

        const requestHeader = {
            'Content-type': 'application/json'
        }

         axios.post(url, requestData, requestHeader)
            .then(response => console.log(response.data) )
            .catch(error => console.log("SOmething went wrong :", error));
    }
    sendPost();
}, [])

return (
    <h2> Post created</h2>
)
//delete a resource, find which method of axios you will use
}
export default CreatePost;