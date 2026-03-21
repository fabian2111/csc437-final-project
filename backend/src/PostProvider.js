import { getEnvVar } from "./getEnvVar.js";
import { ObjectId } from "mongodb";

export class PostProvider{
    constructor(mongoClient){
        this.mongoClient = mongoClient;
        const collectionName = getEnvVar("POSTS_COLLECTION_NAME");
        this.collection = this.mongoClient.db().collection(collectionName);
    }

    getAllPosts(type){
        const pipeline = [];

        pipeline.push({
            $match: {
                type: type
            }
        })

        return this.collection.aggregate(pipeline).toArray();
    }

    async getProfilePosts(username){

        const pipeline = [];
            pipeline.push({
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: 'username',
                    as: 'user'
                }
            })

            pipeline.push({
                $match: {
                    userId: username
                }
            })

            pipeline.push({
                $unwind: {
                    path: '$user'
                }
            })

            // pipeline.push({
            //     $unset: ["userId"]
            // })

        return await this.collection.aggregate(pipeline).toArray();


    }


    async getOnePost(postId){
        console.log(ObjectId.isValid(postId))
        if(ObjectId.isValid(postId)){
            const pipeline = [];
            pipeline.push({
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: 'username',
                    as: 'user'
                }
            })

            pipeline.push({
                $match: {
                    _id: new ObjectId(postId)
                }
            })

            pipeline.push({
                $unwind: {
                    path: '$user'
                }
            })

            // pipeline.push({
            //     $unset: ["userId"]
            // })

            return await this.collection.aggregate(pipeline).toArray();

        }

    }



    async createPost(title, description, username, type){

        const newPost = await this.collection.insertOne({
            title: title,
            description: description,
            type: type,
            userId: username,
            comments: []
        });
        return newPost.insertedId;
    }


    async addComment(postId, comment){


        // if(comment.length <= 0){
        //     return 400;
        // }

        if(ObjectId.isValid(postId)){
            const newCommentRes = await this.collection.updateOne({ _id: new ObjectId(postId) }, {$push: {comments: comment} })
            return await newCommentRes.matchedCount;
        }
        else{
            return 404;
        }



    }

}
