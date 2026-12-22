export const SITE_URL = "https://www.swhtecnologia.com.br";
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/logo.png`;

export type SeoConfig = {
  title: string;
  description: string;
};

export const PAGE_SEO = {
  home: {
    title: "SWH Tecnologia Computacional | Appliances para Firewall e Computador Industrial",
    description:
      "Fabricamos appliances firewall para pfSense e OPNsense, PABX-IP e PCs industriais. Hardware brasileiro desde 1999.",
  },
  empresa: {
    title: "SWH Tecnologia Computacional | Appliances para Firewall e Computador industrial",
    description:
      "Conheça a SWH, fabricante brasileira de hardware industrial desde 1999, com appliances firewall, PABX-IP e PCs industriais.",
  },
  solucoes: {
    title: "Firewall UTM para Empresas | SWH",
    description:
      "Proteja sua rede com firewall UTM dedicado: VPN, IDS/IPS, filtro web, multi-link, failover e controle de banda.",
  },
  produtos: {
    title: " Appliances para Firewall e Computador industrial",
    description:
      "Conheça appliances firewall para pfSense e OPNsense, PABX-IP e PCs industriais da SWH. Consulte especificações e cotação.",
  },
  segmentos: {
    title: "Segmentos SWH | Indústria, ISP, Telecom e Governo",
    description:
      "Soluções SWH para indústria, ISPs, telecom, integradores, corporativo e governo com hardware industrial brasileiro.",
  },
  suporte: {
    title: "Suporte SWH | Garantia, RMA e Downloads",
    description:
      "Central de suporte SWH: garantia, RMA, downloads de datasheets e respostas para dúvidas técnicas sobre os produtos.",
  },
  contato: {
    title: "Contato SWH | Cotação e Atendimento Comercial",
    description:
      "Solicite cotação, datasheet ou fale com a equipe comercial da SWH em São José dos Campos, São Paulo.",
  },
  pabx: {
    title: "Appliances PABX-IP para Empresas | SWH",
    description:
      "Appliances PABX-IP rack 1U com slot FXO/FXS ou E1, compatíveis com Asterisk, para centrais corporativas e operadoras.",
  },
} satisfies Record<string, SeoConfig>;

export const CATALOG_SEO = {
  firewall: {
    title: "Appliances Firewall para pfSense e OPNsense",
    description:
      "Appliances firewall de 4 a 10+ portas para pfSense e OPNsense, em formatos compacto e rack 1U. Solicite cotação.",
  },
  pabx: {
    title: "Appliances PABX-IP | SWH",
    description:
      "Appliances PABX-IP rack 1U com slot FXO/FXS ou E1 para centrais corporativas e operadoras. Solicite cotação.",
  },
  "pc-industrial": {
    title: "PC Industrial Fanless | SWH",
    description:
      "Mini PCs industriais fanless em alumínio, com Intel Celeron ou Core, suporte VESA e operação em ambientes industriais.",
  },
} satisfies Record<string, SeoConfig>;

export const PRODUCT_SEO = {
  "WEA-EPJ414L": {
    title: "Appliances Firewall para pfSense WEA-EPJ414L – 4 Portas 2.5GbE | SWH",
    description:
      "Appliance firewall compacto com Celeron J4125, 4 portas Intel I225 2.5GbE e AES-NI para pfSense e OPNsense. Solicite cotação.",
  },
  "WEA-SW1P4L": {
    title: "Appliances Firewall para pfSense Firewall WEA-SW1P4L – 4 Portas 2.5GbE | SWH",
    description:
      "Appliance firewall compacto com Celeron J4125, 4 portas Intel I226 2.5GbE e AES-NI para pfSense e OPNsense.",
  },
  "WEA-ROJ414L": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-ROJ414L | SWH",
    description:
      "Appliance firewall rack 1U com Celeron J4125, 4 portas Intel I225 2.5GbE e fonte interna para pfSense e OPNsense.",
  },
  "WEA-ROJ416L": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-ROJ416L | SWH",
    description:
      "Appliance firewall rack 1U com Celeron J4125 e 6 portas Intel I225 2.5GbE para pfSense e OPNsense. Solicite cotação.",
  },
  "WEA-GTJ644L": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-GTJ644L | SWH",
    description:
      "Appliance firewall rack 1U com Celeron J6412, até 32 GB de RAM e 4 portas Intel I226 2.5GbE para pfSense e OPNsense.",
  },
  "WEA-GTJ646L": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-GTJ646L | SWH",
    description:
      "Appliance firewall rack 1U com Celeron J6412, até 32 GB de RAM e 6 portas Intel I226 2.5GbE para pfSense e OPNsense.",
  },
  "WEA-B75A6L": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-B75A6L | SWH",
    description:
      "Appliance firewall rack 1U com 6 portas Intel Gigabit, processador Intel Core e dois discos SATA para pfSense e OPNsense.",
  },
  "WEA-AT1581N": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-AT1581N | SWH",
    description:
      "Appliance firewall rack 1U com Intel Core, 8 portas Gigabit e expansão SFP/SFP+ para redes corporativas. Solicite cotação.",
  },
  "WEA-F592JE": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-F592JE | SWH",
    description:
      "Appliance firewall rack 1U com Intel Core, 8 portas Gigabit expansíveis até 12 e RAID 1 para pfSense e OPNsense.",
  },
  "WEA-AT1781": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-AT1781 | SWH",
    description:
      "Appliance firewall rack 1U com Intel Core, 8 portas Gigabit e expansão de 4 portas SFP ou 10G SFP+.",
  },
  "WEA-ATC236": {
    title: "Appliances Firewall para pfSense Rack 1U WEA-ATC236 | SWH",
    description:
      "Appliance firewall rack 1U com Xeon ou Core, até 64 GB de RAM e portas modulares Gigabit, SFP e 10G SFP+. Solicite cotação.",
  },
  "WEA-F594JE": {
    title: "PABX-IP WEA-F594JE – Intel Core e RAID | SWH",
    description:
      "Appliance PABX-IP rack 1U com Intel Core, RAID 0/1 e slot PCIe para placa FXO/FXS ou E1. Solicite cotação.",
  },
  "WEA-F792JE": {
    title: "PABX-IP WEA-F792JE – Celeron e Asterisk | SWH",
    description:
      "Appliance PABX-IP rack 1U com Celeron N3160, 2 portas Gigabit e slot PCIe para placa FXO/FXS ou E1. Compatível com Asterisk.",
  },
  "WEC-BLJ41MS2": {
    title: "PC Industrial WEC-BLJ41MS2 – Celeron | SWH",
    description:
      "Mini PC industrial fanless com Celeron J4125, 2 portas Gigabit, HDMI e VGA, suporte VESA e operação de 0 a 50 °C.",
  },
  "WEC-BLCI3400SU": {
    title: "PC Industrial WEC-BLCI3400SU – Core i3 | SWH",
    description:
      "Mini PC industrial fanless com Intel Core i3-4005U, 2 HDMI, 2 portas Gigabit, 4 USB 3.0 e suporte VESA.",
  },
  "WEC-BLCI55200U": {
    title: "PC Industrial WEC-BLCI55200U – Core i5 | SWH",
    description:
      "Mini PC industrial fanless com Intel Core i5-5200U, 2 HDMI, 2 portas Gigabit e suporte VESA para ambientes industriais.",
  },
} satisfies Record<string, SeoConfig>;

export function createSeo(config: SeoConfig, path: string) {
  const url = `${SITE_URL}${path}`;

  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title: config.title },
      { name: "description", content: config.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SWH Tecnologia" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: config.title },
      { property: "og:description", content: config.description },
      { property: "og:url", content: url },
      { property: "og:image", content: DEFAULT_SOCIAL_IMAGE },
      { property: "og:image:alt", content: "SWH Tecnologia Computacional" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: config.title },
      { name: "twitter:description", content: config.description },
      { name: "twitter:image", content: DEFAULT_SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "SWH Tecnologia Computacional" },
    ],
  };
}
