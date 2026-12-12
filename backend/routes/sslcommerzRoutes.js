import express from "express";
import { 
  initPayment, paymentSuccess, paymentFail, paymentCancel, paymentIPN 
} from "../controllers/sslcommerzController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/init", protect, initPayment);
router.post("/success/:tran_id", paymentSuccess);
router.post("/fail/:tran_id", paymentFail);
router.post("/cancel/:tran_id", paymentCancel);
router.post("/ipn", paymentIPN);

export default router;