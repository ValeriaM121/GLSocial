/*
    This file serves as the way to run the server. It should run the server and check on connections.
    If there's a failed connection to database shut server down. If there's 
*/

import "dotenv/config";
import app from "./app.js";
import { config } from "dotenv";
import { Connection } from "../src/config/database.js"
import { db } from "./prisma/db.js";

config();
await Connection();

/**
 * The get can be removed
 */
app.get("/hello", (req,res)=>{
    res.json({message: "Hello World"});
})

const PORT = process.env.PORT || 8000;

const server = app.listen(PORT, "0.0.0.0", () =>{
    console.log(`Server is running on PORT ${PORT}`);
});


 process.on("uncaughtException", (error)=>{
    console.log(`Uncaught Exception: ${error}`);
    server.close(async()=>{
        await db.close();
        process.exit(1);
    });
 });

 process.on("unhandledRejection", (error)=>{
    console.log(`Unhandled Rejection: ${error}`);
    server.close(async()=>{
        await db.close();
        process.exit(1);
    });
 });

 process.on("SIGTERM", async()=>{
    console.log("SIGTERM recieved, shutting down");
    server.close(async ()=>{
        await db.close();
        process.exit(0);
    });

    setTimeout(()=>{
        console.log("Forced shutdown due to timeout");
        process.exit(1);
    },10000).unref();

 });

 process.on("SIGINT", async()=>{
    console.log("SIGINT recieved, shutting down");
    server.close(async ()=>{
        await db.close();
        process.exit(0);
    });

    setTimeout(()=>{
        console.log("Forced shutdown due to timeout");
        process.exit(1);
    },10000).unref();
 });