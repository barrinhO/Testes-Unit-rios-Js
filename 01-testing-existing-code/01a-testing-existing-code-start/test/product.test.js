import { describe, test, expect } from "vitest";
import { validateProduct } from "../src/product";

describe("validateProduct", () => {
  test("Deve retornar um produto válido", () => {
    const product = {
      name: "Banana",
      price: 10,
      stock: 4,
    };

    const result = validateProduct(product.name, product.price, product.stock);
    expect(result).toBe(true);
  });
});
