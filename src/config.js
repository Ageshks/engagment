const publicImage = (filename) => encodeURI(`/${filename}`);

const bridePortrait = publicImage("B12343 Aneesha copy (1).jpg");
const groomPortrait = publicImage("WhatsApp Image 2026-11-21 at 17.11.23.jpeg");
const couplePortrait = publicImage("WhatsApp Image 2026-11-20 at 22.28.55.jpeg");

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
    date: "2027-01-03T00:00:00+05:30",
    time: null,
    venue: "Kunnathuvalappil Plaza",
    address: "Aanakallu, Thrissur, Kerala",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=10.469061802298278%2C76.22903713865534",
    mapEmbedUrl:
      "https://www.google.com/maps?q=10.469061802298278%2C76.22903713865534&output=embed",
  },
  heroImage: couplePortrait,
  gallery: [
    {
      src: publicImage("prewedding-DSC07741.jpg"),
      alt: "Agesh and Aneesha standing together in the garden",
    },
    {
      src: publicImage("prewedding-DSC07915.jpg"),
      alt: "Agesh and Aneesha sharing a playful moment",
    },
    {
      src: publicImage("prewedding-DSC08067.jpg"),
      alt: "Aneesha and Agesh sharing a tender moment",
    },
    {
      src: publicImage("prewedding-DSC09440.jpg"),
      alt: "Aneesha in a traditional pre-wedding portrait",
    },
    {
      src: publicImage("prewedding-DSC09168.jpg"),
      alt: "Agesh and Aneesha together at the garden pavilion",
      className: "gallery-wide",
    },
  ],
  // Replace these URLs with local files in public/, such as "/images/bride.jpg".
  // Add a music file under public/ and set this to "/music.mp3" to show the player.
  musicUrl: "",
};
