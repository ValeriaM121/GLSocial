import { db } from "../prisma/db.js"


const registerUser = async(req,res)=>{
    try {
        const { username, email, password, confirmPassword }= req.body;
        if(!username || !email || !password || !confirmPassword){
            res.status(400).json({message: "All fields needs to be filled"});
        }

        email = email.toLowerCase();
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const usernameRegex =  /^[a-z][a-z0-9._]{3,}$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&$#])[A-Za-z\d@$!%*?&#]{8,50}$/;
        if(!emailRegex.test(email)){
            res.status(400).json({message: "Invalid Email"});
        }

        const checkUserEmail = await db.orm.public.User.whereUnique({
            email
        }).first();

        if(checkUserEmail){
            res.status(400).json({message: "User exists already."});
        }

        const checkUserUsername = await db.orm.Public.User.whereUnique({
            username
        }).first();

        if(checkUserUsername){
            res.status(400).json({message: "Username already exists. Please try another one."});
        }

        if(!usernameRegex.test(password)){
            res.status(400).json({message: "Invalid username (Needs to be all lowercase and 3 characters long)."});
        }
        if(!passwordRegex.test(password)){
            res.status(400).json({message: "Password needs to be 8 characters long. Must contain an uppercase letter, lowercase letter, and a unique character (@$!%*>&#) and a digit."});
        }

        if(password !== confirmPassword){
            res.status(400).json({message: "Password don't match."});
        }


        res.status(200).json({message: "Testing!", body: body});
    } catch (error) {
        console.error(`Error with API call: ${error}`);
        return res.status(500).json({message: `Internal Server Error`});
    }
}

export{ registerUser }