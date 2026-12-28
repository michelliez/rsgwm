const unsplash = (id, width) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${width}`;

export const photos = {
  bridge: unsplash('1518391846015-55a9cc003b25', 2000),
  meeting: unsplash('1551836022-4c4c79ecde51', 1600),
  analysis: unsplash('1460925895917-afdab827c52f', 1400),
  planning: unsplash('1454165804606-c3d57bc86b40', 1600),
  towers: unsplash('1486406146926-c627a92ad1ab', 1600),
  city: unsplash('1449824913935-59a10b8d2000', 2000),
  residence: unsplash('1545324418-cc1a3fa10c00', 1200)
};
