import mongoose from "mongoose"
import { serverConfig } from "./index.ts"

export async function connectDB() {
    try {
       const connectionInstance = await mongoose.connect(`${serverConfig.DATABASE_URL}/${serverConfig.DATABASE_NAME}`)
        console.log("Database connected successfully")
        console.log(`Database connected on host: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.error("Database connection failed", error)
        process.exit(1)
    }
}
