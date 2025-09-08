// // File: /app/api/plan/[slug]/route.js
// import Plan from "@/models/Plan";
// import { connectMongo } from "@/lib/mongodb";

// export async function GET(req, { params }) {
//   const headers = {
//     "Access-Control-Allow-Origin": "*", // enable CORS for frontend
//     "Access-Control-Allow-Methods": "GET, OPTIONS",
//   };

//   if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

//   try {
//     await connectMongo();

//     const slug = params.slug;
//     console.log("🔍 Looking for slug:", slug);

//     const plan = await Plan.findOne({ slug });
//     if (!plan) {
//       console.warn("⚠️ Plan not found for slug:", slug);
//       return new Response(JSON.stringify({ error: "Plan not found" }), { status: 404, headers });
//     }

//     console.log("✅ Found plan:", plan);
//     return new Response(JSON.stringify(plan), { status: 200, headers });
//   } catch (err) {
//     console.error("❌ Error in /api/plan/:slug:", err.message);
//     return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers });
//   }
// }





import Plan from "@/models/Plan";
import { connectMongo } from "@/lib/mongodb";

export async function GET(req, context) {
  // Await context to get params
  const { params } = await context;
  const headers = {
    "Access-Control-Allow-Origin": "*", // enable CORS for frontend
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Content-Type": "application/json",
  };

  // Handle preflight request
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  try {
    await connectMongo();

    const slug = params.slug;
    console.log("🔍 Looking for slug:", slug);

    const plan = await Plan.findOne({ slug });
    if (!plan) {
      console.warn("⚠️ Plan not found for slug:", slug);
      return new Response(JSON.stringify({ error: "Plan not found" }), { status: 404, headers });
    }

    console.log("✅ Found plan:", plan);
    return new Response(JSON.stringify(plan), { status: 200, headers });
  } catch (err) {
    console.error("❌ Error in /api/plan/:slug:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers });
  }
}
