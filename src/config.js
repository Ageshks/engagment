const image = (id, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const invitation = {
  bride: {
    name: "Aneesha",
    fullName: "Aneesha",
    father: "Mr. K V Balan",
    mother: "Mrs. Chandrika Balan",
    portrait: image("photo-1534528741775-53994a69daeb", 1000),
    portraitAlt: "A portrait of the bride",
  },
  groom: {
    name: "Agesh",
    fullName: "Agesh",
    father: "Mr. Soman K K",
    mother: "Late Mrs. Padmavathy Soman",
    portrait: image("photo-1500648767791-00dcc994a43e", 1000),
    portraitAlt: "A portrait of the groom",
  },
  event: {
    // Set an ISO date with timezone, for example "2027-02-14T18:00:00+05:30".
    date: null,
    time: null,
    venue: "Kunnathuvalappil Plaza",
    address: "Aanakallu, Thrissur, Kerala",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=10.469061802298278%2C76.22903713865534",
    mapEmbedUrl:
      "https://www.google.com/maps?q=10.469061802298278%2C76.22903713865534&output=embed",
  },
  heroImage: image("photo-1519741497674-611481863552", 2000),
  gallery: [
    {
      src: image("photo-1532712938310-34cb3982ef74", 1200),
      alt: "An intimate wedding celebration",
      className: "gallery-tall",
    },
    {
      src: image("photo-1523438885200-e635ba2c371e", 1000),
      alt: "A couple sharing a joyful moment",
      className: "",
    },
    {
      src: image("photo-1511285560929-80b456fea0bc", 1000),
      alt: "A beautiful wedding day",
      className: "",
    },
    {
      src: image("photo-1583939003579-730e3918a45a", 1200),
      alt: "A romantic portrait of a couple",
      className: "gallery-wide",
    },
  ],
  // Replace these URLs with local files in public/, such as "/images/bride.jpg".
  // Add a music file under public/ and set this to "/music.mp3" to show the player.
  musicUrl: "",
};
