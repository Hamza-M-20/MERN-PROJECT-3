
const jwt = require("jsonwebtoken");

const  verifyToken = (req, res, next) => {
  try {
   
    console.log('Authorization header:', req.headers.authorization);

    const token = req.headers.authorization.split(" ")[1];
    console.log('Extracted token:', token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded JWT:', decoded);

  
    req.user = decoded.payload;
    console.log('req.user after assignment:', req.user);

    next();
  } catch (err) {
   
    console.error('verifyToken error:', err);
   
    res.status(401).json({ err: "Invalid token." });
  }
}

const requireadminkey = (req, res, next) => {
 
  const provided = req.header('admin-key');      
  if (provided !== process.env.ADMIN_API_KEY) {
    return res.status(403).json({ message: 'ACCESS DENIED' });
  }
  next();
};

module.exports = { verifyToken, requireadminkey };

