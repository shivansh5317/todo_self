const mongoose = require('mongoose');
const ObjectId= mongoose.ObjectId;
const schema = mongoose.schema;

const user = new mongoose.Schema(
    {
        email: {type:String,unique:true},
        password : String,
        name: String,
        userId: ObjectId
    }
)

const todo = new mongoose.Schema({
    title:String,
    done: Boolean,
    userId: ObjectId
})



const UserModel =  mongoose.model('users',user);
const ToDoModel =  mongoose.model('todos', todo);



module.exports = {
    UserModel : UserModel,
    TodoModel : ToDoModel   
}