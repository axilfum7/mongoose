import {connect} from "mongoose";
import { config } from "dotenv";
config();

export async function connectDB(){
    try {
        await connect(String(process.env.MONGO_URI));
        console.log('database connected')
    } catch (error) {
        console.error(`error on connecting to the database: ${error}`)
    }
}