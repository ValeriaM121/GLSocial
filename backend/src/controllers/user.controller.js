import { db } from "../prisma/db.js"
import bcrypt from 'bcryptjs'
import { generateToken } from "../utils/generateToken.js";
import crypto from "crypto"

const generateRefreshToken = async(userId, deviceName) =>{
    const refreshTokenExpirationDays = 7;
    let newRefreshToken = crypto.randomBytes(32).toString("hex");
    let hashRefreshToken = crypto.createHash("sha256").update(newRefreshToken).digest("hex");
    let expireRefreshToken = new Date(Date.now() + refreshTokenExpirationDays * 24 * 60 * 60 * 1000);

    const maxLoops = 5;
    let loop = 0;

    while(loop < maxLoops){
        try {
            await db.orm.public.refreshToken.create({
                tokenHash: hashRefreshToken,
                expiresAt: expireRefreshToken,
                userId,
                deviceName,
                lastUsedAt: new Date()
            })
            return { newRefreshToken }
        } catch (error) {
            if(error.code === "P2002"){
                newRefreshToken = crypto.randomBytes(32).toString("hex");
                hashRefreshToken = crypto.createHash("sha256").update(newRefreshToken).digest("hex");
                expireRefreshToken = new Date(Date.now() + refreshTokenExpirationDays * 24 * 60 * 60 * 1000);
                loop++;
                if(loop > maxLoops){
                    throw error;
                }
            }else{
                throw error;
            }
        }
    }

}

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const usernameRegex =  /^[a-z][a-z0-9._]{3,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&$#])[A-Za-z\d@$!%*?&#]{8,50}$/;


const registerUser = async(req,res)=>{
    try {
        const { username, email, password, confirmPassword, deviceName }= req.body;
        
        if(!username || !email || !password || !confirmPassword){
            return res.status(400).json({message: "All fields needs to be filled"});
        }

        //Might add it into top if but for now here just to check
        if(!deviceName){
            return res.status(400).json({message: "Device Name not found"});
        }

        let emailLower = email.toLowerCase();
        if(!emailRegex.test(emailLower)){
            return res.status(400).json({message: "Invalid Email"});
        }

        const checkUserEmail = await db.orm.public.User.whereUnique({
            email: emailLower
        }).first();

        if(checkUserEmail){
            return res.status(400).json({message: "User exists already."});
        }

        const checkUserUsername = await db.orm.public.User.whereUnique({
            username
        }).first();

        if(checkUserUsername){
            return res.status(400).json({message: "Username already exists. Please try another one."});
        }

        if(!usernameRegex.test(username)){
            return res.status(400).json({message: "Invalid username (Needs to be all lowercase and 3 characters long)."});
        }
        if(!passwordRegex.test(password)){
            return res.status(400).json({message: "Password needs to be 8 characters long. Must contain an uppercase letter, lowercase letter, and a unique character (@$!%*>&#) and a digit."});
        }

        if(password !== confirmPassword){
            return res.status(400).json({message: "Password don't match."});
        }

        //hass and salt password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await db.orm.public.User.create({
            username,
            email: emailLower,
            password: hashedPassword
        });

        const token = generateToken(user.id);
        const { newRefreshToken } = await generateRefreshToken(user.id, deviceName);

        return res.status(201).json({
            message: "Successfully Registered User!",
            user:{
                username: user.username,
                email: user.email,
                completeOnboarding: user.completeOnboarding
            },
            token,
            refreshToken: newRefreshToken
        });
    } catch (error) {
        console.error(`Error with API call: ${error}`);
        return res.status(500).json({message: `Internal Server Error`});
    }
}

const loginUser = async(req, res) =>{
    try {
        const { email, password, deviceName } = req.body;
        if(!email || !password){
            return res.status(400).json({message: "All fields needs to be filled"});
        } 

        //could add to top if when done
        if(!deviceName){
            return res.status(400).json({message: "No device name found."});
        }
        let emailLower = email.toLowerCase();

        if(!emailRegex.test(emailLower)){
            return res.status(400).json({message: "Invalid email"});
        }

        if(!passwordRegex.test(password)){
            return res.status(400).json({message: "Invalid Password"});
        }

        const checkUserEmail = await db.orm.public.User.whereUnique({
            email: emailLower
        }).first();

        if(!checkUserEmail){
            return res.status(400).json({message: "Email or password is incorrect."});
        }

        const checkPassword = await bcrypt.compare(password, checkUserEmail.password);
        if(!checkPassword){
            return res.status(400).json({message: "Email or password is incorrect."});
        }

        const token = generateToken(checkUserEmail.id);
        const { newRefreshToken } = await generateRefreshToken(checkUserEmail.id,deviceName);

        return res.status(200).json({
            message: "Successfully logged User in",
            user:{
                email: checkUserEmail.email,
                username: checkUserEmail.username,
                completeOnboarding: checkUserEmail.completeOnboarding
            },
            token,
            refreshToken: newRefreshToken
        });


    } catch (error) {
        console.error(`Error logging in user: ${error}`);
        return res.status(500).json({message: `Internal Server Error`});
    }
}


/**
 * Need to add route to refresh token
 * refresh route is basically deal with once token expires check 
 * database with refresh token check if it's before expires for refresh token
 * also since dealing with deviceName need to check if deviceName matches so not on
 * multiple devices being able to refresh.
 * Major one can't forget is CHECK THE REFRESH TOKEN GIVEN FROM FRONTEND!!!
 * The refreshtoken from frontend is not hashed but database will be. need to hash frontend
 * refreshtoken and check if it exists in the databse.
 */

const refreshToken = async(req,res) => {
    try {
        const { refreshToken, deviceName } = req.body;
        if(!refreshToken){
            return res.status(401).json({message: "Unauthorized User"});
        }
        if(!deviceName){
            return res.status(400).json({message: "No device name was sent"});
        }

        const hashRefreshToken = crypto.createHash("sha256").update(refreshToken).digest("hex");
        const dbRefreshToken = await db.orm.public.RefreshToken.whereUnique({
            tokenHash: hashRefreshToken
        }).first();

        if(!dbRefreshToken){
            return res.status(401).json({message: "Unauthorized User"});
        }

        if(dbRefreshToken.deviceName !== deviceName){
            return res.status(401).json({message: "Unauthprized User - device mismatch"});
        }

        if(dbRefreshToken.revokedAt !== null){
            return res.status(401).json({message: "Unauthorized User"});
        }

        if(new Date(dbRefreshToken.expiresAt).getTime() < Date.now()){
            return res.status(401).json({message: "Time has exceeded."});
        }


        
        const token = generateToken(dbRefreshToken.userId);
        const { newRefreshToken } = await generateRefreshToken(dbRefreshToken.userId, deviceName);

        await db.orm.public.RefreshToken
            .where({ id: dbRefreshToken.id})
            .update({revokedAt: new Date()})

        return res.status(200).json({
            message: "Successfully refreshed token",
            token,
            refreshToken: newRefreshToken
        });
    } catch (error) {
        console.error(`Error with Refreshing Token: ${error}`);
        return res.status(500).json({message: `Internal Server Error`})
    }
}

const logout = async(req, res) => {
    try {
        const { refreshToken, deviceName } = req.body
        if(!refreshToken){
            return res.status(401).json({message:"Unauthorized user."});
        }
        if(!deviceName){
            return res.status(400).json({message: "No Device Name"});
        }

        const hashRefreshToken = crypto.createHash("sha256").update(refreshToken).digest("hex");
        const dbRefreshToken = await db.orm.public.RefreshToken.where({tokenHash: hashRefreshToken}).first();

        if(!dbRefreshToken){
            return res.status(401).json({message: "Unauthorized User"});
        }
        if(dbRefreshToken.deviceName !== deviceName){
            return res.status(401).json({message: "Unauthorized User - No Device Name"});
        }

        await db.orm.public.RefreshToken
            .where({id: dbRefreshToken.id})
            .update({revokedAt: new Date()})
        
        return res.status(200).json({message: "Successfully logged out."});

    } catch (error) {
        console.error(`Error logging user out: ${error}`);
        return res.status(500).json({message: `Internal Server Error.`});
    }
}

export{ registerUser, loginUser, refreshToken, logout }