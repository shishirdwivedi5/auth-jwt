const mongoose = require('mongoose')

function connectDB (){
    mongoose.connect(process.env.DB_url)
    .then(()=>{
        console.log("DB connect")
    }).catch(()=>{
console.log("DB NOT connect")
    })
}

module.exports = connectDB