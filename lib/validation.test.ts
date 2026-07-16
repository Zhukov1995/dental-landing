import { describe, it, expect } from "vitest";
import { validateName, validatePhone } from "./validation";

describe("validateName", () => {
  it("отклоняет пустое имя", () => {
    expect(validateName("")).not.toBeNull();
  });

  it("отклоняет пробельное имя", () => {
    expect(validateName("   ")).not.toBeNull();
  });

  it("отклоняет слишком короткое имя", () => {
    expect(validateName("А")).not.toBeNull();
  });

  it("принимает корректное имя", () => {
    expect(validateName("Иван")).toBeNull();
  });
});

describe("validatePhone", () => {
  it("отклоняет пустой телефон", () => {
    expect(validatePhone("")).not.toBeNull();
  });

  it("отклоняет буквы вместо цифр", () => {
    expect(validatePhone("abcdef")).not.toBeNull();
  });

  it("отклоняет слишком короткий номер", () => {
    expect(validatePhone("+7 999 12")).not.toBeNull();
  });

  it("принимает номер из 11 цифр с форматированием", () => {
    expect(validatePhone("+7 (999) 123-45-67")).toBeNull();
  });
});
