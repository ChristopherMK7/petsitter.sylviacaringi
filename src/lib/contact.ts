export const CONTACT = {
  name: "Sylvia Caringi",
  title: "Pet Sitter & Dog Walker",
  whatsappNumber: "5511971869710",
  instagramHandle: "sylviacaringiterapeuta",
  region: "Grande São Paulo",
} as const;

export const AVATAR_SRC: string | null = "/images/sylvia-portrait.png";

export function waLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const instagramLink = `https://instagram.com/${CONTACT.instagramHandle}`;
