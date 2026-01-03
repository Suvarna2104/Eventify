const admin = require('firebase-admin')
const initializeApp = async ()=>{
    
    await admin.initializeApp({
        credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),
    });
    console.log("Firebase initialized")
}

module.exports = initializeApp