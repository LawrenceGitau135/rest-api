import mongoose from "mongoose";

//creation of a schema
//creatin of a model based off of that schema

const userSchema = new mongoose.Schema(
    {
       firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: false,
    },
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    }
    },
    {
        timestamps: true,////this will give you the createdAt and updatedAt
    }
);

const User = mongoose.model("user", userSchema);

export default User