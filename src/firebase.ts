import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getDatabase } from "firebase/database"

const firebaseConfig = {
    apiKey: "AIzaSyBUaXSoY8CBswe3akeWgNd2nCODHDDdzSY",
    authDomain: "todos-36ec9.firebaseapp.com",
    projectId: "todos-36ec9",
    storageBucket: "todos-36ec9.firebasestorage.app",
    messagingSenderId: "927826536555",
    appId: "1:927826536555:web:119c07042837096b87292e",
    measurementId: "G-S9W7ZG057R"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getDatabase(app)


