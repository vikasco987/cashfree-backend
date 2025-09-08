import axios from "axios";

export async function POST(req) {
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

    return Response.json({
      success: true,
      order_id: orderId,
      payment_session_id: orderResponse.data.payment_session_id,
    });
  } catch (err) {
    console.error("💥 Cashfree error:", err.response?.data || err.message);
    return Response.json(
      {
        success: false,
        message: "Payment initiation failed",
        error: err.response?.data || err.message,
      },
      { status: 500 }
    );
  }
}
