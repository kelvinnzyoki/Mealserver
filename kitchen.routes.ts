import { Router } from "express";
import { ok } from "../../utils/apiResponse";
import { getKitchenStatus } from "./kitchen.service";

// Public: the website polls this to show the Open / Closed sign.
export const kitchenRouter = Router();

kitchenRouter.get("/status", async (_req, res, next) => {
  try {
    res.set("Cache-Control", "no-store");
    ok(res, await getKitchenStatus());
  } catch (err) {
    next(err);
  }
});

export default kitchenRouter;
