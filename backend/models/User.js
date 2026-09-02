import mongoose from 'mongoose'

const userSchema= new mongoose.Schema({
    name: {type:String, required:true},
    email: {type:String, required:true,unique:true},
    password: {type:String,required:true},
    preferredLang: {type:String,enum:['en','fr','sw'], default:'en'},
    createdAt: {type:Date, default: Date.now}
})

const User=mongoose.model('User',userSchema)
export default User