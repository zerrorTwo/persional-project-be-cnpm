import mongoose from "mongoose";
import config from "./config.json" assert { type: "json" };

const env = process.env.NODE_ENV || "development";
const dbConfig = config[env];

const connectDB = async () => {
  try {
    const mongoUri = `mongodb://${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`;

    await mongoose.connect(mongoUri, {
      // useNewUrlParser và useUnifiedTopology không cần cho mongoose 8+
    });

    console.log(`✓ MongoDB connected to ${dbConfig.database} (${env})`);
    return mongoose.connection;
  } catch (error) {
    console.error("✗ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
