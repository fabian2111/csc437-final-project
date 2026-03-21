import express from "express";
import { getEnvVar } from "./getEnvVar.js";
import { SHARED_TEST } from "./shared/example.js";
import { VALID_ROUTES } from "../../shared/ValidRoutes.js";
import { connectMongo } from "./connectMongo.js";
import { PostProvider } from "./PostProvider.js";
import { CredentialsProvider } from "./CredentialsProvider.js";
import { registerAuthRoutes } from "../routes/authRoutes.js";

import {verifyAuthToken} from "../routes/verifyAuthToken.js"
import { GoalsProvider } from "./GoalsProvider.js";

const PORT = Number.parseInt(getEnvVar("PORT", false), 10) || 3000;
const STATIC_DIR = getEnvVar("STATIC_DIR") || "public";
const app = express();
app.use(express.static(STATIC_DIR));

const mongo = connectMongo();
const posts = new PostProvider(mongo);
const userCreds = new CredentialsProvider(mongo);
const goals = new GoalsProvider(mongo);

registerAuthRoutes(app, userCreds);

app.get("/hello", (req, res) => {
    res.send("Hello, World " + SHARED_TEST);
});

app.use(express.json())

app.get(Object.values(VALID_ROUTES), (req, res) => {
    res.sendFile("index.html", { root: STATIC_DIR })
})

app.use("/api/posts{/*all}", verifyAuthToken);
//app.use("/api/posts", verifyAuthToken);
app.use("/api/goals", verifyAuthToken);

app.get("/api/posts/home", async (req, res) => {
    //console.log("test");
    const postArray = await posts.getAllPosts("home");
    res.send(postArray);
})

app.get("/api/posts/forum", async (req, res) => {
    const forumPostsArray = await posts.getAllPosts("forum");
    res.send(forumPostsArray);
})

app.get("/api/posts/profile", async (req, res) => {
    const profilePostsArray = await posts.getProfilePosts(req.userInfo.username);

    res.send(profilePostsArray);
})




app.get("/api/goals", async (req, res) => {
    const goalsArray = await goals.getAllGoals(req.userInfo.username);
    res.send(goalsArray);
})



app.post("/api/posts/home", async (req, res) => {
    const title = req.body.title;
    const description = req.body.description;
    const username = req.userInfo.username;

    const newPostId = await posts.createPost(title, description, username, "home");
    const newPost = await posts.getOnePost(newPostId);

    res.status(201).send(newPost)

})



app.post("/api/posts/forum", async (req, res) => {
    const title = req.body.title;
    const description = req.body.description;
    const username = req.userInfo.username;

    const newPostId = await posts.createPost(title, description, username, "forum");
    //console.log(newPostId);

    const newPost = await posts.getOnePost(newPostId);
    //console.log(newPost);

    res.status(201).send(newPost)

})

app.post("/api/goals", async (req, res) => {
    const title = req.body.title;
    const amount = req.body.description;
    const username = req.userInfo.username;

    const newTrackerId = await goals.createTracker(title, amount, username);
    // console.log(newTrackerId)

    const newTracker = await goals.getOneTracker(newTrackerId);
    // console.log(newTracker);

    res.status(201).send(newTracker)
})

app.patch("/api/posts/:postId/comments", async (req, res) => {
    const postId = req.params.postId;
    const comDesc = `${req.userInfo.username}: ${req.body.comment}`;

    const result = await posts.addComment(postId, comDesc);

    if(result == 404){
        res.status(404).send({
            error: "Not found",
            message: "Cannot find post"
        });
    }

    else if(result == 1){
        console.log(postId);

        const newComment = await posts.getOnePost(postId);

        console.log(newComment);
        res.status(201).send(newComment[0].comments);
    }

})


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}.  CTRL+C to stop.`);
});
