import { signInWithEmailAndPassword } from "firebase/auth";
import { FIREBASE_AUTH } from "../config/firebase.config";


export const login = async (email,password)=>{
    try {
        const {user} = await signInWithEmailAndPassword(FIREBASE_AUTH,email,password);
        return user;
    }
    catch (error) {
        return error
        console.log("Login error",error);
    }
}