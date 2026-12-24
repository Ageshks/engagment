const publicImage = (filename) => encodeURI(`/${filename}`);

const bridePortrait = publicImage("B12343 Aneesha copy (1).jpg");
const groomPortrait = publicImage("WhatsApp Image 2026-11-21 at 17.11.23.jpeg");
const couplePortrait = publicImage("WhatsApp Image 2026-11-20 at 22.28.55.jpeg");
const preWeddingPhotos = [
  "DSC07706.jpg",
  "DSC07714.jpg",
  "DSC07729.jpg",
  "DSC07741.jpg",
  "DSC07753.jpg",
  "DSC07757.jpg",
  "DSC07763.jpg",
  "DSC07770.jpg",
  "DSC07784.jpg",
  "DSC07788.jpg",
  "DSC07797.jpg",
  "DSC07806.jpg",
  "DSC07915.jpg",
  "DSC07920.jpg",
  "DSC07938.jpg",
  "DSC07978.jpg",
  "DSC08001.jpg",
  "DSC08043.jpg",
  "DSC08067.jpg",
  "DSC08093.jpg",
  "DSC08135.jpg",
  "DSC08144.jpg",
  "DSC08179.jpg",
  "DSC08368.jpg",
  "DSC08436.jpg",
  "DSC08451.jpg",
  "DSC08472.jpg",
  "DSC08546.jpg",
  "DSC08756.jpg",
  "DSC08926.jpg",
  "DSC08959.jpg",
  "DSC08961.jpg",
  "DSC08999.jpg",
  "DSC09009.jpg",
  "DSC09033.jpg",
  "DSC09121.jpg",
  "DSC09145.jpg",
  "DSC09168.jpg",
  "DSC09182.jpg",
  "DSC09198.jpg",
  "DSC09207.jpg",
  "DSC09214.jpg",
  "DSC09290.jpg",
  "DSC09405.jpg",
];

export const invitation = {
  bride: {
    name: "Aneesha",
    fullName: "Aneesha",
    father: "Mr. K V Balan",
    mother: "Mrs. Chandrika Balan",
    portrait: bridePortrait,
    portraitAlt: "A studio portrait of Aneesha",
  },
  groom: {
    name: "Agesh",
    fullName: "Agesh",
    father: "Mr. Soman K K",
    mother: "Late Mrs. Padmavathy Soman",
    portrait: groomPortrait,
    portraitAlt: "A studio portrait of Agesh",
  },
  event: {
    // Set an ISO date with timezone, for example "2027-02-14T18:00:00+05:30".
    date: "2027-01-03T16:00:00+05:30",
    time: "4:00 PM – 9:00 PM",
    venue: "Arimpur Community Hall",
    address: "Arimpur, Thrissur, Kerala",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=10.4974088%2C76.145953",
    mapEmbedUrl:
      "https://www.google.com/maps?q=10.4974088%2C76.145953&output=embed",
  },
  heroImage: couplePortrait,
  gallery: [
    {
      src: couplePortrait,
      alt: "Agesh and Aneesha sharing a joyful moment",
    },
    ...preWeddingPhotos.map((filename, index) => ({
      src: publicImage(`gallery/${filename}`),
      alt: `Pre-wedding photo ${filename.replace(".jpg", "")} of Agesh and Aneesha`,
      className:
        index % 11 === 0 ? "gallery-tall" : index % 7 === 0 ? "gallery-wide" : "",
    })),
  ],
  // Replace these URLs with local files in public/, such as "/images/bride.jpg".
  // Add a music file under public/ and set this to "/music.mp3" to show the player.
  musicUrl: "",
};
