import mongoose from "mongoose";
import dotenv from "dotenv";
import colors from "colors";
import users from "./data/users.js";
import products from "./data/products.js";
import User from "./models/userModel.js";
import Product from "./models/productModel.js";
import Order from "./models/orderModel.js";
import connectDB from "./config/db.js";

dotenv.config();

await connectDB();

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
  
    const createdUsers = await User.insertMany(users);
  
    const adminUser = createdUsers[0]._id;
    const sampleProducts = products.map((product) => {
        return { ...product, user: adminUser };
    })

     await Product.insertMany(sampleProducts);
    //  const res = await Product.insertMany(sampleProducts, { ordered: false });
    //  console.log(`Inserted products: ${res.length}`);

    console.log("Data Imported!".green.inverse);
    await mongoose.connection.close();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    console.log("Insert failed name:", error?.name);
    console.log("Insert failed code:", error?.code);
    console.log("Insert failed message:", error?.message);
    process.exit(1);
    
  }
}

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Data Destroyed!".red.inverse);
    await mongoose.connection.close();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
}

if (process.argv[2] === "-d") {
  console.log("Destroying Data..." + process.argv[2]);
  destroyData();
} else {
  importData();
  console.log("Importing Data..." + process.argv[1]);
}