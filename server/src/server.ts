import { genericErrorHandler } from "./middlewares/error.middleware.ts"
import { attachCorelationId } from "./middlewares/corelation.middleware.ts"
import express from "express"
import { serverConfig } from "./config/index.ts"
const app = express()


// add a correlationId to every request 
app.use(attachCorelationId)



import v1Router from "./routes/v1/index.routes.ts"

app.use("/api/v1",v1Router)



// custome error handler middleware to handle all the errors in the application
app.use(genericErrorHandler)



app.listen(serverConfig.PORT,()=> {
    console.log("server is running on port",serverConfig.PORT);
})