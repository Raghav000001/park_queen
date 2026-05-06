import dotenv from "dotenv"
dotenv.config()  
import { genericErrorHandler } from "./middlewares/error.middleware.ts"
import { attachCorelationId } from "./middlewares/corelation.middleware.ts"
import express from "express"
import { serverConfig } from "./config/index.ts"
import cors from "cors"
const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin:serverConfig.ORIGIN,
    credentials:true,
    methods:["GET","POST","PUT","DELETE"],
    allowedHeaders:["Content-Type","Authorization","Idempotency-Key"],
    exposedHeaders:["Content-Type","Authorization","Idempotency-Key"],
    maxAge:600,
    preflightContinue:false,
    optionsSuccessStatus:204
}))

app.use(attachCorelationId)



import v1Router from "./routes/v1/index.routes.ts"
import logger from "./config/logger.config.ts"
import { connectDB } from "./config/db.config.ts"

app.use("/api/v1",v1Router)
app.use(genericErrorHandler)


connectDB().then(()=> {
    app.listen(serverConfig.PORT,()=> {
        logger.info(`app is running on port: ${serverConfig.PORT}`);
    })
}).catch((error)=> {
    logger.error("Database connection failed", error)
    process.exit(1)
})