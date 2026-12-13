import SSLCommerzPayment from "sslcommerz-lts";
import Invoice from "../models/Invoice.js";

export const initPayment = async (req, res) => {
  try {
    const { invoiceId } = req.body;
    const invoice = await Invoice.findById(invoiceId);

    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    if (invoice.status === "Paid") return res.status(400).json({ message: "Invoice already paid" });

    const tran_id = `HMS_INV_${invoice._id}_${Date.now()}`;

    const data = {
      total_amount: invoice.amount,
      currency: "BDT",
      tran_id: tran_id,
      // ⬇️ পেমেন্ট শেষে Render (ব্যাকএন্ড) সার্ভারে ফিরে আসবে ⬇️
      success_url: `https://hms-backend-yh4s.onrender.com/api/payment/success/${tran_id}`, 
      fail_url: `https://hms-backend-yh4s.onrender.com/api/payment/fail/${tran_id}`,
      cancel_url: `https://hms-backend-yh4s.onrender.com/api/payment/cancel/${tran_id}`,
      ipn_url: `https://hms-backend-yh4s.onrender.com/api/payment/ipn`,
      shipping_method: "NO", 
      product_name: invoice.description || "Hospital Service",
      product_category: "Healthcare",
      product_profile: "general",
      cus_name: req.user.name,
      cus_email: req.user.email,
      cus_add1: "Dhaka",
      cus_city: "Dhaka",
      cus_state: "Dhaka",
      cus_postcode: "1000",
      cus_country: "Bangladesh",
      cus_phone: "01711111111",
      cus_fax: "01711111111",
      ship_name: req.user.name, 
      ship_add1: "Dhaka",
      ship_city: "Dhaka",
      ship_state: "Dhaka", 
      ship_postcode: "1000",
      ship_country: "Bangladesh",
    };

    const sslcz = new SSLCommerzPayment(process.env.STORE_ID, process.env.STORE_PASSWD, false);
    const apiResponse = await sslcz.init(data);

    if (apiResponse?.GatewayPageURL) {
      invoice.transactionId = tran_id; 
      await invoice.save();
      return res.status(200).json({ url: apiResponse.GatewayPageURL });
    } else {
      console.log("SSLCommerz Exact Error:", apiResponse);
      return res.status(400).json({ 
        message: apiResponse.failedreason || "Failed to generate payment URL",
      });
    }
  } catch (error) {
    console.error("SSLCommerz Init Error:", error);
    
    if (error.code === 'ETIMEDOUT' || error.name === 'FetchError') {
      return res.status(500).json({ 
        message: "Network Error: Unable to connect to SSLCommerz." 
      });
    }
    
    res.status(500).json({ message: "Payment initialization failed" });
  }
};

export const paymentSuccess = async (req, res) => {
  const { tran_id } = req.params;
  try {
    const invoice = await Invoice.findOne({ transactionId: tran_id });
    
    // ⬇️ Vercel (ফ্রন্টএন্ড) এর সঠিক লিংক ⬇️
    if (!invoice) return res.redirect(`https://hospital-management-system-2liqaiohq-sazedur.vercel.app/app/billing?status=failed`);

    invoice.status = "Paid";
    await invoice.save();
    // ⬇️ সঠিক বানান: status=success ⬇️
    res.redirect(`https://hospital-management-system-2liqaiohq-sazedur.vercel.app/app/billing?status=success`);
  } catch (error) {
    res.redirect(`https://hospital-management-system-2liqaiohq-sazedur.vercel.app/app/billing?status=failed`);
  }
};

export const paymentFail = async (req, res) => {
  // ⬇️ সঠিক বানান: status=failed ⬇️
  res.redirect(`https://hospital-management-system-2liqaiohq-sazedur.vercel.app/app/billing?status=failed`);
};

export const paymentCancel = async (req, res) => {
  // ⬇️ সঠিক বানান: status=cancelled ⬇️
  res.redirect(`https://hospital-management-system-2liqaiohq-sazedur.vercel.app/app/billing?status=cancelled`);
};

export const paymentIPN = async (req, res) => {
  res.status(200).send("IPN Received");
};