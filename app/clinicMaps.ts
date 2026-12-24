type Pin = {
  link: string;
  lat: number;
  lng: number;
  placeId: string;
  feature: string;
};
export const clinicMaps: Record<string, Pin> = {
  Bhubaneswar: {
    link: "https://maps.app.goo.gl/T92hqEeDXKXm9htx9",
    lat: 20.2833129,
    lng: 85.8330696,
    placeId: "ChIJLe7pRbwJGToR-JXpJO7Y6I8",
    feature: "0x3a1909bc45e9ee2d:0x8fe8d8ee24e995f8",
  },
  Nimapada: {
    link: "https://maps.app.goo.gl/sbPHcBdba24NUo689",
    lat: 20.0619617,
    lng: 86.0006859,
    placeId: "ChIJCRBocQCXGToR2IA1sxu6PUA",
    feature: "0x3a19970071681009:0x403dba1bb33580d8",
  },
};
export function mapEmbed(city: string) {
  const { lat, lng, feature } = clinicMaps[city];
  return (
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d" +
    lng +
    "!3d" +
    lat +
    "!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s" +
    encodeURIComponent(feature) +
    "!2sSound%20Spectrum%20Hearing%20%26%20Speech%20Clinic!5e0!3m2!1sen!2sin!4v1780000000000"
  );
}
export function directions(city: string) {
  const { lat, lng, placeId } = clinicMaps[city];
  return (
    "https://www.google.com/maps/dir/?api=1&destination=" +
    lat +
    "," +
    lng +
    "&destination_place_id=" +
    placeId
  );
}
