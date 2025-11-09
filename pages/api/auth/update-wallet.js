import clientPromise from "../../../lib/mongodb";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { walletAddress } = req.body;
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your-secret-key"
    );

    const client = await clientPromise;
    const db = client.db("nftbazzar");

    // Update wallet address
    await db.collection("users").updateOne(
      { email: decoded.email },
      { $set: { walletAddress, updatedAt: new Date() } }
    );

    res.status(200).json({ message: "Wallet address updated successfully" });
  } catch (error) {
    console.error("Update wallet error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
