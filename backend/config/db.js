const mongoose = require("mongoose");
const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/DeepakCRM"
        )
        console.log("mongooDB connected");
    }

        catch (error){
            console.log(error);

        };

};
module.exports=connectDB