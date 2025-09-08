// File: /app/api/plan/all/route.js
import Plan from "@/models/Plan";
import { connectMongo } from "@/lib/mongodb";

export async function GET() {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
  };

  try {
    await connectMongo();

    console.log("📦 Fetching all plans...");
    const allPlans = await Plan.find({});
    console.log("📦 Plans fetched:", allPlans.length);

    return new Response(JSON.stringify(allPlans), { status: 200, headers });
  } catch (err) {
    console.error("❌ Error in /api/plan/all:", err.message);
    return new Response(JSON.stringify({ error: "Failed to fetch plans" }), { status: 500, headers });
  }
}
