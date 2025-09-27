const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if(!token){
    return res.status(401).json({message: "Unauthorized"});
  }
  try{
    const decodedTokenInfo = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.userInfo = decodedTokenInfo;
    console.log(req.userInfo);
    next();
  }
  catch(err){
    return res.status(403).json({message: "Forbidden"});

  }
  }

module.exports = authMiddleware;