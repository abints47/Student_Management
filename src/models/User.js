
const mongoose = require('mongoose');

const loginScheme =  new mongoose.Schema({
    fullName : {
        type: String,
        required : true,
        trim : true
    },
    email: {
        type: String,
        required: true,
        unique : true,
        lowercase : true,
        trim: true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type: String,
        enum : ['student', 'admin'],
        default : 'student'
    }

},{
    timestamps: true,
    versionKey : false
});

module.exports = mongoose.model('Login',loginScheme );


