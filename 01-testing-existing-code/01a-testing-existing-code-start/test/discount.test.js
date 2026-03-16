import { describe, test, expect } from "vitest";
import { applyDiscount } from "../src/discount";

describe("applyDiscount", () => {
  test("Deve aplicar o desconto corretamente", () => {
    const price = 100;
    const percentage = 10;

    const result = applyDiscount(price, percentage);

    expect(result).toBe(90);
  });
});
