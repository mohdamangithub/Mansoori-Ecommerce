import mongoose, { mongo } from "mongoose";
const connectToDB = async () => {
    mongoose.connection.on("connected", () => {
      console.log("DB Connected");
    });
    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce `);
};

export default connectToDB;
