import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { env } from "./config/env";
import { apiLimiter } from "./middleware/rateLimiter";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import vendorRoutes from "./modules/vendors/vendor.routes";
import foodRoutes from "./modules/food/food.routes";
import cartRoutes from "./modules/cart/cart.routes";
import orderRoutes from "./modules/orders/order.routes";
import paymentRoutes from "./modules/payments/payment.routes";
import riderRoutes from "./modules/riders/rider.routes";
import deliveryRoutes from "./modules/delivery/delivery.routes";
import adminRoutes from "./modules/admin/admin.routes";
import reviewRoutes from "./modules/reviews/review.routes";
import couponRoutes from "./modules/coupons/coupon.routes";
import subscriptionRoutes from "./modules/subscriptions/subscription.routes";
import zoneRoutes from "./modules/zones/zone.routes";
import internalRoutes from "./modules/internal/internal.routes";
import seedRoute from "./modules/admin/seed.route";
import adminFoodImages from "./modules/admin/adminFoodImages.routes";
import { kitchenRouter } from "./modules/kitchen/kitchen.routes";



const app = express();

app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.corsOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

if (!env.isProd) {
  app.use(morgan("dev"));
}

app.use("/api", apiLimiter);

app.get('/', (_req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Mpishi254 API is running',
  });
});

app.get("/health", (_req, res) =>
  res.json({
    ok: true,
    service: "Mpishi254-backend",
    env: env.nodeEnv,
  })
);

app.use("/api/kitchen", kitchenRouter);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/riders", riderRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/api/admin", seedRoute);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/zones", zoneRoutes);
app.use("/api/internal", internalRoutes);
app.use("/api/admin", adminFoodImages);



app.use(notFoundHandler);
app.use(errorHandler);

export default app;
