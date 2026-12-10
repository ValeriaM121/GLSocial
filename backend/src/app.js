/*
    This files serves to bring the connection to the frontend and routes together to
    work on the server.js.
*/
import express from "express"
import cors from "cors"
//import cors from "cors"
//import routes
import userRoutes from "./routes/user.route.js"

const app = express();

//following is for frontend connection
app.use(cors({
    origin: ["http://192.168.1.173:8081"],
    credentials: true
}))


//The following is for using json and urlencoded so stuff that's in the url

app.use(express.json())
app.use(express.urlencoded({extended:true}))
//Declare routes like app.use("pathName", routeVariable)
app.use("/auth", userRoutes);


export default app;