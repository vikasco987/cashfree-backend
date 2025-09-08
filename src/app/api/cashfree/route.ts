// import axios from "axios";

// export async function POST(req) {
//   try {
//     const { name, email, phone, amount } = await req.json();
//     const orderId = "ORD_" + Date.now();

//     const orderUrl =
//       process.env.CASHFREE_ENV === "PROD"
//         ? "https://api.cashfree.com/pg/orders"
//         : "https://sandbox.cashfree.com/pg/orders";

//     const orderResponse = await axios.post(
//       orderUrl,
//       {
//         order_id: orderId,
//         order_amount: amount,
//         order_currency: "INR",
//         customer_details: {
//           customer_id: email.replace(/[^a-zA-Z0-9_-]/g, "_"),
//           customer_name: name,
//           customer_email: email,
//           customer_phone: phone,
//         },
//         order_meta: {
//           return_url: `https://magicscale.in/payment-success?order_id=${orderId}`,
//         },
//       },
//       {
//         headers: {
//           "x-client-id": process.env.CASHFREE_APP_ID,
//           "x-client-secret": process.env.CASHFREE_SECRET_KEY,
//           "x-api-version": "2022-09-01",
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     return Response.json({
//       success: true,
//       order_id: orderId,
//       payment_session_id: orderResponse.data.payment_session_id,
//     });
//   } catch (err) {
//     console.error("💥 Cashfree error:", err.response?.data || err.message);
//     return Response.json(
//       {
//         success: false,
//         message: "Payment initiation failed",
//         error: err.response?.data || err.message,
//       },
//       { status: 500 }
//     );
//   }
// }




import axios from "axios";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*", // ✅ replace with your frontend domain if you want stricter rules
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}

export async function POST(req: Request) {
  const headers = {
    "Access-Control-Allow-Origin": "*", // ✅ replace * with https://magicscale.in in production
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json",
  };

  try {
    const { name, email, phone, amount } = await req.json();
    const orderId = "ORD_" + Date.now();

    const orderUrl =
      process.env.CASHFREE_ENV === "PROD"
        ? "https://api.cashfree.com/pg/orders"
        : "https://sandbox.cashfree.com/pg/orders";

    const orderResponse = await axios.post(
      orderUrl,
      {
        order_id: orderId,
        order_amount: amount,
        order_currency: "INR",
        customer_details: {
          customer_id: email.replace(/[^a-zA-Z0-9_-]/g, "_"),
          customer_name: name,
          customer_email: email,
          customer_phone: phone,
        },
        order_meta: {
          return_url: `https://magicscale.in/payment-success?order_id=${orderId}`,
        },
      },
      {
        headers: {
          "x-client-id": process.env.CASHFREE_APP_ID,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY,
          "x-api-version": "2022-09-01",
          "Content-Type": "application/json",
        },
      }
    );

    return new Response(
      JSON.stringify({
        success: true,
        order_id: orderId,
        payment_session_id: orderResponse.data.payment_session_id,
      }),
      { status: 200, headers }
    );
  } catch (err: any) {
    console.error("💥 Cashfree error:", err.response?.data || err.message);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Payment initiation failed",
        error: err.response?.data || err.message,
      }),
      { status: 500, headers }
    );
  }
}
