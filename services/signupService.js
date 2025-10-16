import { createUserWithEmailAndPassword } from "firebase/auth";
import { FIREBASE_AUTH } from "../config/firebase.config";


export const signUp = async (email,password)=>{
    try {
        const {user} = await createUserWithEmailAndPassword(FIREBASE_AUTH,email,password);
        return user;
    }
    catch (error) {
        return error
        console.log("Login error",error);
    }
}