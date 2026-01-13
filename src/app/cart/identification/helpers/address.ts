import { shippingAddressTable } from "@/db/schema";

type ShippingAddress = typeof shippingAddressTable.$inferSelect;

export const formatAddress = (address: ShippingAddress): string => {
  const parts = [
    address.recipientName,
    address.street,
    address.number,
    address.complement,
    address.neighborhood,
  ].filter(Boolean);
  return parts.join(", ");
};
