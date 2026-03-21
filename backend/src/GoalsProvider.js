import { getEnvVar } from "./getEnvVar.js";
import { ObjectId } from "mongodb";

export class GoalsProvider{
    constructor(mongoClient){
        this.mongoClient = mongoClient;
        const collectionName = getEnvVar("GOALS_COLLECTION_NAME");
        this.collection = this.mongoClient.db().collection(collectionName);
    }

    getAllGoals(username){
        const pipeline = [];

        pipeline.push({
            $match: {
                username: username
            }
        })

        return this.collection.aggregate(pipeline).toArray();
    }

    // createGoal(title, ){
    // }

    async getOneTracker(trackerId){
        if(ObjectId.isValid(trackerId)){
            const pipeline = [];

            pipeline.push({
                $match: {
                    _id: new ObjectId(trackerId)
                }
            })

            // pipeline.push({
            //     $unset: ["userId"]
            // })

            return await this.collection.aggregate(pipeline).toArray();

        }
    }

    async createTracker(title, amount, username){
        const newTracker = await this.collection.insertOne({
            title: title,
            amount: amount,
            username: username
        });
        return newTracker.insertedId;
    }


}
