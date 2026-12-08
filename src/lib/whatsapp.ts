import { siteConfig } from "@/config";

export function whatsappLink(message: string, phone: string = siteConfig.whatsapp): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function serviceMessage(servico: string): string {
  return siteConfig.mensagemServico.replace("{servico}", servico).replace("{nome}", siteConfig.nome);
}

export function formatKz(valor: number): string {
  return `${valor.toLocaleString("pt-AO").replace(/\s|,/g, ".").replace(/\u00a0|\u202f/g, ".")} Kz`;
}
