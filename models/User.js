const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {type: String, required: true, unique: true , trim:true},
  email: {type: String, required: true, unique: true ,lowercase:true, trim:true},
  password: {type: String, required: true},
  role : {type : String , enum:['admin','user'], default:'user' }, // enum only allows specific values

},{timestamps:true} ) // timeStamps -> Automatically adds createdAt and updatedAt fields

module.exports = mongoose.model('User', UserSchema);



