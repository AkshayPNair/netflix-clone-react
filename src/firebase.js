import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth/cordova";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyA6zxift7Yr39EUUmlAarrfm3949r453mM",
  authDomain: "netflix-clone-80abb.firebaseapp.com",
  projectId: "netflix-clone-80abb",
  storageBucket: "netflix-clone-80abb.firebasestorage.app",
  messagingSenderId: "466453189125",
  appId: "1:466453189125:web:9e9c54e3625326a2e8c26c"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db=getFirestore(app);

const signup= async(name,email,password)=>{
    try {
       const res= await createUserWithEmailAndPassword(auth,email,password);
       const user=res.user;
       await addDoc(collection(db,'user'),{
        uid:user.uid,
        name,
        authProvider:"local",
        email,
       })
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}
const login=async(email,password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password)
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}
const logout=()=>{
    signOut(auth)
}
export {auth,db,login,signup,logout}