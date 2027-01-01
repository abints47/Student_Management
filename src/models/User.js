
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
        // Password is only required for accounts that sign up with email/password
        required : function () {
            return !this.googleId;
        }
    },
    googleId : {
        type : String,
        unique : true,
        sparse : true,
        trim : true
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
