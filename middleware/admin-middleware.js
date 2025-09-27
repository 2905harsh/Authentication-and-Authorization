const isAdminUser = (req,res,next)=>{
  const {role} = req.userInfo;
  if(role !== 'admin'){
    return res.status(403).json({
      success : false,
      message : "Access denied. Admins only"
    });
  }
  next();
}

module.exports = isAdminUser;