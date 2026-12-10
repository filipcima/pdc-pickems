import { writeFile } from "node:fs/promises";

const LINES = `
Joe Cullen | ENG | 32 | The Rockstar
Tommy Morris | ENG | 69 |
Max Hopp | GER | 63 | Handsome
Greg Ritchie | SCO | 100 |
Luke Littler | ENG | 1 | The Nuke
Christian Kist | NED | 81 | The Lipstick
Jeffrey de Graaf | SWE | 40 |
David Fidler | CZE | |
Scott Williams | ENG | 51 | Shaggy
Jeffrey de Zwaan | NED | 101 |
Cameron Menzies | SCO | 25 |
Jack Drayton | ENG | |
Callan Rydz | ENG | 42 | The Riot
Kaya Baysal | TUR | |
Wessel Nijman | NED | 11 |
Jamai van den Herik | NED | 223 |
Maik Kuivenhoven | NED | 61 |
Adam Sevada | USA | 158 |
Niels Zonneveld | NED | 26 |
Gary Mawson | USA | |
James Wade | ENG | 8 | The Machine
Beau Greaves | ENG | 73 |
Gabriel Clemens | GER | 43 | The German Giant
Mal Cuming | AUS | |
Ian White | ENG | 59 | Diamond
Kam Weng Cheng | MAC | |
Connor Scutt | ENG | 55 |
Carl Wilson | ENG | |
Andrew Gilding | ENG | 28 | Goldfinger
Lok Yin Lee | HKG | |
Chris Dobey | ENG | 16 | Hollywood
Cor Dekker | NOR | 80 |
Madars Razma | LVA | 49 | Razmatazz
Paolo Nebrida | PHI | 138 |
Lukas Wenig | GER | 65 |
Vicky Pruim | SWE | |
Gian van Veen | NED | 2 | The Giant
Fred Krueger | USA | |
Gary Anderson | SCO | 18 | The Flying Scotsman
Jurjen van der Velde | NED | 99 |
Kim Huybrechts | BEL | 44 | The Hurricane
Haruki Muramatsu | JPN | |
Rob Cross | ENG | 24 | Voltage
Derek Coulson | WAL | 116 |
Ross Smith | ENG | 7 | Smudger
Rusty-Jake Rodriguez | AUT | 118 |
Michael Smith | ENG | 37 | Bully Boy
Brody Klinge | AUS | |
Justin Hood | ENG | 39 |
Daniel Larsson | SWE | |
Daryl Gurney | NIR | 31 | Superchin
András Borbély | HUN | 188 |
Alan Soutar | SCO | 56 | Soots
Alexander Merkx | NED | 91 |
Ryan Searle | ENG | 14 | Heavy Metal
Tom Sykes | ENG | 74 |
Cristo Reyes | ESP | 62 | The Spartan
Archie Self | ENG | 151 |
James Hurrell | ENG | 45 |
Charlie Manby | ENG | 78 |
Jonny Clayton | WAL | 5 | The Ferret
Joe Hunt | ENG | 84 |
Damon Heta | AUS | 22 | The Heat
Anton Östlund | SWE | 131 |
Sebastian Białecki | POL | 41 |
Christian Perez | PHI | |
Rob Owen | WAL | 60 |
David Cameron | CAN | |
Kevin Doets | NED | 17 |
Dawid Herberg | POL | |
Josh Rock | NIR | 13 | Rocky
Adam Gawlas | CZE | 98 |
Karel Sedláček | CZE | 38 |
David Munyua | KEN | |
Raymond van Barneveld | NED | 50 | Barney
Gemma Hayter | ENG | |
Luke Humphries | ENG | 4 | Cool Hand
Owen Bates | ENG | 96 |
Niko Springer | GER | 30 |
Tom Bissell | ENG | 76 |
Mensur Suljović | AUT | 53 | The Gentle
Stef Kosters | NED | |
Ritchie Edhouse | ENG | 58 | The Bull
Darius Labanauskas | LTU | 87 | Lucky D
Dirk van Duijvenbode | NED | 23 | The Titan
Rudie van Staden | RSA | |
Stephen Bunting | ENG | 10 | The Bullet
Motomu Sakai | JPN | |
Bradley Brooks | ENG | 52 |
Paul Krohne | GER | 145 |
Jermaine Wattimena | NED | 20 | The Machine Gun
Jesús Salate | ARG | 228 |
Gerwyn Price | WAL | 3 | The Iceman
Raymond Smith | AUS | 158 |
Ricky Evans | ENG | 46 | Rapid
Darryl Pilgrim | ENG | 79 |
Brendan Dolan | IRL | 47 | The History Maker
Ryuta Arihara | JPN | |
Ryan Joyce | ENG | 27 | Relentless
Leon Weber | GER | 92 |
Peter Wright | SCO | 36 | Snakebite
Henry Coates | ENG | 85 |
Martin Schindler | GER | 12 | The Wall
Mario Vandenbogaerde | BEL | 71 | Super Mario
Mickey Mansell | IRL | 48 | Clonoe Cyclone
Cam Crabtree | ENG | 67 |
Keane Barry | IRL | 54 | Dynamite
Fallon Sherrock | ENG | | Queen of the Palace
Michael van Gerwen | NED | 6 | Mighty Mike
José Marques | POR | |
William O'Connor | IRL | 29 | The Magpie
Lihao Wen | CHN | |
Richard Veenstra | NED | 57 |
Man Lok Leung | HKG | |
Dave Chisnall | ENG | 33 | Chizzy
Lisa Ashton | ENG | 158 | The Lancashire Rose
Krzysztof Ratajski | POL | 21 | The Polish Eagle
Jim Long | CAN | 86 |
Danny Noppert | NED | 15 | The Freeze
Brayden Hall | CAN | |
Mike De Decker | BEL | 35 | The Real Deal
Nitin Kumar | IND | |
Ricardo Pietreczko | GER | 34 | Pikachu
Daniel Klose | GER | 135 |
Nathan Aspinall | ENG | 9 | The Asp
Jimmy van Schie | NED | 89 |
Luke Woodhouse | ENG | 19 | Woody
Ben Robb | NZL | |
`.trim().split("\n");

const PAIRS = [
  ["Joe Cullen", "Tommy Morris"],
  ["Max Hopp", "Greg Ritchie"],
  ["Luke Littler", "Christian Kist"],
  ["Jeffrey de Graaf", "David Fidler"],
  ["Scott Williams", "Jeffrey de Zwaan"],
  ["Cameron Menzies", "Jack Drayton"],
  ["Callan Rydz", "Kaya Baysal"],
  ["Wessel Nijman", "Jamai van den Herik"],
  ["Maik Kuivenhoven", "Adam Sevada"],
  ["Niels Zonneveld", "Gary Mawson"],
  ["James Wade", "Beau Greaves"],
  ["Gabriel Clemens", "Mal Cuming"],
  ["Ian White", "Kam Weng Cheng"],
  ["Connor Scutt", "Carl Wilson"],
  ["Andrew Gilding", "Lok Yin Lee"],
  ["Chris Dobey", "Cor Dekker"],
  ["Madars Razma", "Paolo Nebrida"],
  ["Lukas Wenig", "Vicky Pruim"],
  ["Gian van Veen", "Fred Krueger"],
  ["Gary Anderson", "Jurjen van der Velde"],
  ["Kim Huybrechts", "Haruki Muramatsu"],
  ["Rob Cross", "Derek Coulson"],
  ["Ross Smith", "Rusty-Jake Rodriguez"],
  ["Michael Smith", "Brody Klinge"],
  ["Justin Hood", "Daniel Larsson"],
  ["Daryl Gurney", "András Borbély"],
  ["Alan Soutar", "Alexander Merkx"],
  ["Ryan Searle", "Tom Sykes"],
  ["Cristo Reyes", "Archie Self"],
  ["James Hurrell", "Charlie Manby"],
  ["Jonny Clayton", "Joe Hunt"],
  ["Damon Heta", "Anton Östlund"],
  ["Sebastian Białecki", "Christian Perez"],
  ["Rob Owen", "David Cameron"],
  ["Kevin Doets", "Dawid Herberg"],
  ["Josh Rock", "Adam Gawlas"],
  ["Karel Sedláček", "David Munyua"],
  ["Raymond van Barneveld", "Gemma Hayter"],
  ["Luke Humphries", "Owen Bates"],
  ["Niko Springer", "Tom Bissell"],
  ["Mensur Suljović", "Stef Kosters"],
  ["Ritchie Edhouse", "Darius Labanauskas"],
  ["Dirk van Duijvenbode", "Rudie van Staden"],
  ["Stephen Bunting", "Motomu Sakai"],
  ["Bradley Brooks", "Paul Krohne"],
  ["Jermaine Wattimena", "Jesús Salate"],
  ["Gerwyn Price", "Raymond Smith"],
  ["Ricky Evans", "Darryl Pilgrim"],
  ["Brendan Dolan", "Ryuta Arihara"],
  ["Ryan Joyce", "Leon Weber"],
  ["Peter Wright", "Henry Coates"],
  ["Martin Schindler", "Mario Vandenbogaerde"],
  ["Mickey Mansell", "Cam Crabtree"],
  ["Keane Barry", "Fallon Sherrock"],
  ["Michael van Gerwen", "José Marques"],
  ["William O'Connor", "Lihao Wen"],
  ["Richard Veenstra", "Man Lok Leung"],
  ["Dave Chisnall", "Lisa Ashton"],
  ["Krzysztof Ratajski", "Jim Long"],
  ["Danny Noppert", "Brayden Hall"],
  ["Mike De Decker", "Nitin Kumar"],
  ["Ricardo Pietreczko", "Daniel Klose"],
  ["Nathan Aspinall", "Jimmy van Schie"],
  ["Luke Woodhouse", "Ben Robb"],
];

const SESSIONS = [
  ["Pátek 11. 12.", "večer", "20:00"],
  ["Sobota 12. 12.", "odpoledne", "13:30"],
  ["Sobota 12. 12.", "večer", "20:00"],
  ["Neděle 13. 12.", "odpoledne", "13:30"],
  ["Neděle 13. 12.", "večer", "20:00"],
  ["Pondělí 14. 12.", "večer", "20:00"],
  ["Úterý 15. 12.", "odpoledne", "13:30"],
  ["Úterý 15. 12.", "večer", "20:00"],
  ["Středa 16. 12.", "odpoledne", "13:30"],
  ["Středa 16. 12.", "večer", "20:00"],
  ["Čtvrtek 17. 12.", "odpoledne", "13:30"],
  ["Čtvrtek 17. 12.", "večer", "20:00"],
  ["Pátek 18. 12.", "odpoledne", "13:30"],
  ["Pátek 18. 12.", "večer", "20:00"],
  ["Sobota 19. 12.", "odpoledne", "13:30"],
  ["Sobota 19. 12.", "večer", "20:00"],
];

function slug(name) {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const meta = new Map();
for (const line of LINES) {
  const [name, country, rank, nickname] = line.split("|").map((part) => part.trim());
  if (!name || !country) throw new Error(`Špatný řádek: ${line}`);
  if (meta.has(name)) throw new Error(`Duplicitní hráč: ${name}`);
  meta.set(name, {
    country,
    rank: rank ? Number(rank) : null,
    nickname: nickname || undefined,
  });
}

if (PAIRS.length !== 64) throw new Error(`Zápasů je ${PAIRS.length}, má být 64`);
if (SESSIONS.length !== 16) throw new Error("Špatný počet session");
if (meta.size !== 128) throw new Error(`Hráčů v meta je ${meta.size}, má být 128`);

const drawn = new Set(PAIRS.flat());
for (const name of drawn) {
  if (!meta.has(name)) throw new Error(`Ve pavouku chybí meta: ${name}`);
}
for (const name of meta.keys()) {
  if (!drawn.has(name)) throw new Error(`Meta bez zápasu: ${name}`);
}

const seeds = [...meta.values()].map((item) => item.rank).filter((rank) => rank && rank <= 32);
if (new Set(seeds).size !== 32) throw new Error(`Seedů je ${new Set(seeds).size}`);

async function query(titles) {
  const url =
    "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages|description&piprop=thumbnail&pithumbsize=480&titles=" +
    encodeURIComponent(titles.join("|"));
  const response = await fetch(url, {
    headers: { "User-Agent": "OchePickems/1.0 (personal internal tournament board)" },
  });
  if (!response.ok) throw new Error(`Wikipedia ${response.status}`);
  const data = await response.json();
  return Object.values(data.query?.pages ?? {});
}

function usable(page) {
  const description = (page.description || "").toLowerCase();
  const photo = page.thumbnail?.source?.replace(/^http:/, "https:").split("?")[0];
  if (!photo || !/dart/.test(description)) return null;
  if (/_and_|%20and%20/i.test(photo)) return null;
  return photo;
}

const names = [...meta.keys()];
const photos = new Map();

async function absorb(titles) {
  for (let index = 0; index < titles.length; index += 40) {
    const pages = await query(titles.slice(index, index + 40));
    for (const page of pages) {
      if (page.missing) continue;
      const photo = usable(page);
      if (!photo) continue;
      const title = String(page.title).replace(/ \(darts player\)$/i, "");
      photos.set(title, photo);
    }
  }
}

await absorb(names);
const missing = names.filter((name) => !photos.has(name));
await absorb(missing.map((name) => `${name} (darts player)`));
if (photos.has("Robert Owen") && !photos.has("Rob Owen")) {
  photos.set("Rob Owen", photos.get("Robert Owen"));
}

const players = [...meta.entries()]
  .map(([name, item]) => {
    const player = {
      id: slug(name),
      name,
      country: item.country,
      rank: item.rank,
      seed: item.rank && item.rank <= 32 ? item.rank : null,
    };
    if (item.nickname) player.nickname = item.nickname;
    const photo = photos.get(name);
    if (photo) player.photo = photo;
    return player;
  })
  .sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999) || a.name.localeCompare(b.name, "cs"));

const ids = new Set(players.map((player) => player.id));
if (ids.size !== players.length) throw new Error("Kolize id hráčů");

const matches = PAIRS.map((pair, index) => {
  const [day, slot, time] = SESSIONS[Math.floor(index / 4)];
  return {
    id: index + 1,
    a: slug(pair[0]),
    b: slug(pair[1]),
    day,
    slot,
    time,
  };
});

const file = `import type { Match, Player } from "../types";

export const players: Player[] = ${JSON.stringify(players, null, 2)};

export const matches: Match[] = ${JSON.stringify(matches, null, 2)};
`;

await writeFile(new URL("../src/data/tournament.ts", import.meta.url), file);
console.log(`players ${players.length}, photos ${players.filter((player) => player.photo).length}, matches ${matches.length}`);
