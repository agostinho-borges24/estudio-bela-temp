import { describe, expect, it } from "vitest";
import { serviceMessage, whatsappLink, formatKz } from "./whatsapp";

describe("whatsapp", () => {
  it("inclui o serviço na mensagem", () => {
    expect(serviceMessage("Manicure e pedicure")).toBe("Olá! Quero marcar: Manicure e pedicure (Estúdio Bela).");
  });
  it("codifica o link wa.me", () => {
    expect(whatsappLink("Olá! A", "+244 923")).toBe("https://wa.me/244923?text=Ol%C3%A1!%20A");
  });
  it("formata kwanzas", () => {
    expect(formatKz(8000)).toBe("8.000 Kz");
  });
});
