// // /lib/mongodb.js
// import mongoose from "mongoose";

// export async function connectMongo() {
//   if (mongoose.connections[0].readyState) return;
//   await mongoose.connect(process.env.MONGODB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   });
//   console.log("✅ MongoDB connected");
// }



// import mongoose from "mongoose";

// const MONGO_UR = process.env.local.MONGO_UR;

// if (!MONGO_UR) {
//   throw new Error("Please define the MONGODB_URI environment variable inside .env");
// }

// export async function connectMongo() {
//   if (mongoose.connection.readyState >= 1) return;

//   return mongoose.connect(MONGO_UR);
// }







import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGO_URI; // <--- use the exact name from .env

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGO_URI environment variable inside .env"
  );
}

export async function connectMongo() {
  if (mongoose.connection.readyState >= 1) return; // already connected
  return mongoose.connect(MONGODB_URI);
}
