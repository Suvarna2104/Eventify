const admin = require("firebase-admin");

const verifyTokenStudent = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decodedToken = await admin.auth().verifyIdToken(token);

        // console.log(decodedToken) // Debug log
        req.student = {
            uid: decodedToken.uid,
            email: decodedToken.email,
            name: req.body.name || " ",
        };
        next();
    } catch (e) {
        console.error("Error verifying student token:", e); // Changed: Log the actual error
        res.status(403).json({ message: "Invalid or Expired Token", error: e.message }); // Changed: Return error message for easier debugging
    }
};

module.exports =  verifyTokenStudent 
