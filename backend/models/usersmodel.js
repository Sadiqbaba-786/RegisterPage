import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    
}, { timestamps: true });


const User = mongoose.model('User', userSchema);

export default User;


//name ,gmail, password are the fields in the schema


// >>>>Create a Model from the Schema
// A model is a constructor compiled from a schema.

// It represents a MongoDB collection and provides methods to interact with it.