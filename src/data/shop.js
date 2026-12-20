export const SHOP = {
  name: "Shrek Juices",
  // WhatsApp number with country code, no "+" or spaces (Pakistan = 92).
  whatsapp: "923422004590",
  address: "Aptech Learning Orangi Center, Orangi Town, Karachi",
  openHour: 7,
  closeHour: 23,
  mapSrc:
    "https://maps.google.com/maps?q=Aptech%20Orangi%20Center&t=&z=13&ie=UTF8&iwloc=&output=embed",
};

export const waLink = (text) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

// Is the shop open right now (Karachi time)?
export function isOpenNow() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hour12: false,
      timeZone: "Asia/Karachi",
    }).format(new Date())
  );
  return hour >= SHOP.openHour && hour < SHOP.closeHour;
}
