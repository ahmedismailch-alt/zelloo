export const TEST_ORDER_NAME = "Testbestellung";

export function isTestOrder(customerName: string | null | undefined) {
  return customerName === TEST_ORDER_NAME;
}
