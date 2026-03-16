import { describe, test, expect } from "vitest";
import { calculateTotal } from "../src/price";

describe("calculateTotal()", () => {
  test("Deve calcular o total corretamente", () => {
    const price = 150;
    const quantity = 2;

    const result = calculateTotal(price, quantity);

    expect(result).toBe(300);
  });
});
