import { prisma } from "../../config/prisma";
import { AppError } from "../../utils/AppError";

export const KITCHEN_CLOSED_MESSAGE =
  "The kitchen is closed right now, so we can't take new orders. Please check back when we reopen.";

// Missing settings row = never been closed = open.
export async function isKitchenOpen(): Promise<boolean> {
  const s = await prisma.platformSettings.findUnique({
    where: { id: 1 },
    select: { kitchenOpen: true },
  });
  return s?.kitchenOpen ?? true;
}

export async function getKitchenStatus() {
  return { isOpen: await isKitchenOpen() };
}

// Call this at the very top of every function that creates a customer order.
export async function assertKitchenOpen() {
  if (!(await isKitchenOpen())) throw AppError.badRequest(KITCHEN_CLOSED_MESSAGE);
}
