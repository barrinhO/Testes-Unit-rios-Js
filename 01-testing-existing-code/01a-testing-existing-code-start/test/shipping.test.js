import { describe, test, expect } from "vitest";
import { calculateShipping } from "../src/shipping";

describe("calculateShipping()", () => {
  test("Deve calcular o peso corretamente", () => {
    const weight = 4;

    const result = () => calculateShipping(weight);

    expect(result).toThrow;
  });
});
