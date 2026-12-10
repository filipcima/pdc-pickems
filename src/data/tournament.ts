import type { Match, Player } from "../types";

export const players: Player[] = [
  {
    "id": "luke-littler",
    "name": "Luke Littler",
    "country": "ENG",
    "rank": 1,
    "seed": 1,
    "nickname": "The Nuke",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93168.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93168.jpg"
  },
  {
    "id": "gian-van-veen",
    "name": "Gian van Veen",
    "country": "NED",
    "rank": 2,
    "seed": 2,
    "nickname": "The Giant",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93102.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93102.jpg"
  },
  {
    "id": "gerwyn-price",
    "name": "Gerwyn Price",
    "country": "WAL",
    "rank": 3,
    "seed": 3,
    "nickname": "The Iceman",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93167.jpg/500px-2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93167.jpg"
  },
  {
    "id": "luke-humphries",
    "name": "Luke Humphries",
    "country": "ENG",
    "rank": 4,
    "seed": 4,
    "nickname": "Cool Hand",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93049.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93049.jpg"
  },
  {
    "id": "jonny-clayton",
    "name": "Jonny Clayton",
    "country": "WAL",
    "rank": 5,
    "seed": 5,
    "nickname": "The Ferret",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93028_%28cropped%29.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93028_%28cropped%29.jpg"
  },
  {
    "id": "michael-van-gerwen",
    "name": "Michael van Gerwen",
    "country": "NED",
    "rank": 6,
    "seed": 6,
    "nickname": "Mighty Mike",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93162.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93162.jpg"
  },
  {
    "id": "ross-smith",
    "name": "Ross Smith",
    "country": "ENG",
    "rank": 7,
    "seed": 7,
    "nickname": "Smudger",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/b/bf/RossSmithEC25.png"
  },
  {
    "id": "james-wade",
    "name": "James Wade",
    "country": "ENG",
    "rank": 8,
    "seed": 8,
    "nickname": "The Machine",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/2022-06-13_Play-offs_%282022_Premier_League_Darts%29_by_Sandro_Halank%E2%80%93073.jpg/500px-2022-06-13_Play-offs_%282022_Premier_League_Darts%29_by_Sandro_Halank%E2%80%93073.jpg"
  },
  {
    "id": "nathan-aspinall",
    "name": "Nathan Aspinall",
    "country": "ENG",
    "rank": 9,
    "seed": 9,
    "nickname": "The Asp",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93016.jpg/500px-2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93016.jpg"
  },
  {
    "id": "stephen-bunting",
    "name": "Stephen Bunting",
    "country": "ENG",
    "rank": 10,
    "seed": 10,
    "nickname": "The Bullet",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93056.jpg/500px-2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93056.jpg"
  },
  {
    "id": "wessel-nijman",
    "name": "Wessel Nijman",
    "country": "NED",
    "rank": 11,
    "seed": 11,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/8/84/Wessel_Nijman_2025_World_Matchplay.png"
  },
  {
    "id": "martin-schindler",
    "name": "Martin Schindler",
    "country": "GER",
    "rank": 12,
    "seed": 12,
    "nickname": "The Wall",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Martin_Schindler_2024_3.png/500px-Martin_Schindler_2024_3.png"
  },
  {
    "id": "josh-rock",
    "name": "Josh Rock",
    "country": "NIR",
    "rank": 13,
    "seed": 13,
    "nickname": "Rocky",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93130.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93130.jpg"
  },
  {
    "id": "ryan-searle",
    "name": "Ryan Searle",
    "country": "ENG",
    "rank": 14,
    "seed": 14,
    "nickname": "Heavy Metal",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Ryan_Searle_2025.png/500px-Ryan_Searle_2025.png"
  },
  {
    "id": "danny-noppert",
    "name": "Danny Noppert",
    "country": "NED",
    "rank": 15,
    "seed": 15,
    "nickname": "The Freeze",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Danny_Noppert_2025.png/500px-Danny_Noppert_2025.png"
  },
  {
    "id": "chris-dobey",
    "name": "Chris Dobey",
    "country": "ENG",
    "rank": 16,
    "seed": 16,
    "nickname": "Hollywood",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93158.jpg/500px-2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93158.jpg"
  },
  {
    "id": "kevin-doets",
    "name": "Kevin Doets",
    "country": "NED",
    "rank": 17,
    "seed": 17,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Kevin_Doets_2026.png"
  },
  {
    "id": "gary-anderson",
    "name": "Gary Anderson",
    "country": "SCO",
    "rank": 18,
    "seed": 18,
    "nickname": "The Flying Scotsman",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/0/01/Gary_Anderson_2024_%28cropped%29.png"
  },
  {
    "id": "luke-woodhouse",
    "name": "Luke Woodhouse",
    "country": "ENG",
    "rank": 19,
    "seed": 19,
    "nickname": "Woody",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Luke_Woodhouse_WDC_2024.png"
  },
  {
    "id": "jermaine-wattimena",
    "name": "Jermaine Wattimena",
    "country": "NED",
    "rank": 20,
    "seed": 20,
    "nickname": "The Machine Gun",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Jermaine_Wattimena_Grand_Slam_2024.png/500px-Jermaine_Wattimena_Grand_Slam_2024.png"
  },
  {
    "id": "krzysztof-ratajski",
    "name": "Krzysztof Ratajski",
    "country": "POL",
    "rank": 21,
    "seed": 21,
    "nickname": "The Polish Eagle",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Michael_van_Gerwen_6-5_Krzysztof_Ratajski_-_Krzysztof_Ratajski_-_2019251191220_2019-09-08_PDC_European_Darts_Matchplay_-_1685_-_AK8I9902_%28cropped%29_%28cropped%29.jpg/500px-Michael_van_Gerwen_6-5_Krzysztof_Ratajski_-_Krzysztof_Ratajski_-_2019251191220_2019-09-08_PDC_European_Darts_Matchplay_-_1685_-_AK8I9902_%28cropped%29_%28cropped%29.jpg"
  },
  {
    "id": "damon-heta",
    "name": "Damon Heta",
    "country": "AUS",
    "rank": 22,
    "seed": 22,
    "nickname": "The Heat",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Damon_Heta_2025.png/500px-Damon_Heta_2025.png"
  },
  {
    "id": "dirk-van-duijvenbode",
    "name": "Dirk van Duijvenbode",
    "country": "NED",
    "rank": 23,
    "seed": 23,
    "nickname": "The Titan",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Dirk_van_Duijvenbode_%28cropped%29.jpg/500px-Dirk_van_Duijvenbode_%28cropped%29.jpg"
  },
  {
    "id": "rob-cross",
    "name": "Rob Cross",
    "country": "ENG",
    "rank": 24,
    "seed": 24,
    "nickname": "Voltage",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93100.jpg/500px-2025-04-03_Premier_League_Darts_Berlin_2025_by_Sandro_Halank%E2%80%93100.jpg"
  },
  {
    "id": "cameron-menzies",
    "name": "Cameron Menzies",
    "country": "SCO",
    "rank": 25,
    "seed": 25,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Cameron_Menzies_2026.png/500px-Cameron_Menzies_2026.png"
  },
  {
    "id": "niels-zonneveld",
    "name": "Niels Zonneveld",
    "country": "NED",
    "rank": 26,
    "seed": 26,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Niels_Zonneveld_2026.png/500px-Niels_Zonneveld_2026.png"
  },
  {
    "id": "ryan-joyce",
    "name": "Ryan Joyce",
    "country": "ENG",
    "rank": 27,
    "seed": 27,
    "nickname": "Relentless",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Ryan_Joyce_2025_European_Championship.png/500px-Ryan_Joyce_2025_European_Championship.png"
  },
  {
    "id": "andrew-gilding",
    "name": "Andrew Gilding",
    "country": "ENG",
    "rank": 28,
    "seed": 28,
    "nickname": "Goldfinger",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/8/88/Andrew_Gilding_2025_World_Matchplay.png"
  },
  {
    "id": "william-o-connor",
    "name": "William O'Connor",
    "country": "IRL",
    "rank": 29,
    "seed": 29,
    "nickname": "The Magpie",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/William_O%27Connor_%28darts_player%29_%28cropped%29.jpg/500px-William_O%27Connor_%28darts_player%29_%28cropped%29.jpg"
  },
  {
    "id": "niko-springer",
    "name": "Niko Springer",
    "country": "GER",
    "rank": 30,
    "seed": 30,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Niko_Springer_Dezember_2024.jpg/500px-Niko_Springer_Dezember_2024.jpg"
  },
  {
    "id": "daryl-gurney",
    "name": "Daryl Gurney",
    "country": "NIR",
    "rank": 31,
    "seed": 31,
    "nickname": "Superchin",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Daryl_Gurney_2019_PDC_European_Darts_Matchplay_%28cropped%29.jpg/500px-Daryl_Gurney_2019_PDC_European_Darts_Matchplay_%28cropped%29.jpg"
  },
  {
    "id": "joe-cullen",
    "name": "Joe Cullen",
    "country": "ENG",
    "rank": 32,
    "seed": 32,
    "nickname": "The Rockstar",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2022-06-13_Play-offs_%282022_Premier_League_Darts%29_by_Sandro_Halank%E2%80%93053.jpg/500px-2022-06-13_Play-offs_%282022_Premier_League_Darts%29_by_Sandro_Halank%E2%80%93053.jpg"
  },
  {
    "id": "dave-chisnall",
    "name": "Dave Chisnall",
    "country": "ENG",
    "rank": 33,
    "seed": null,
    "nickname": "Chizzy",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Dave_Chisnall_6-2_Ryan_Meikle_-_Dave_Chisnall_-_2019250131009_2019-09-07_PDC_European_Darts_Matchplay_-_0068_-_B70I6438_%28cropped%29.jpg/500px-Dave_Chisnall_6-2_Ryan_Meikle_-_Dave_Chisnall_-_2019250131009_2019-09-07_PDC_European_Darts_Matchplay_-_0068_-_B70I6438_%28cropped%29.jpg"
  },
  {
    "id": "ricardo-pietreczko",
    "name": "Ricardo Pietreczko",
    "country": "GER",
    "rank": 34,
    "seed": null,
    "nickname": "Pikachu",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/1/16/Ricardo_Pietreczko_2025_%28cropped%29.png"
  },
  {
    "id": "mike-de-decker",
    "name": "Mike De Decker",
    "country": "BEL",
    "rank": 35,
    "seed": null,
    "nickname": "The Real Deal",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Mike_de_Decker_2024.png/500px-Mike_de_Decker_2024.png"
  },
  {
    "id": "peter-wright",
    "name": "Peter Wright",
    "country": "SCO",
    "rank": 36,
    "seed": null,
    "nickname": "Snakebite",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Peter_Wright_2025.png/500px-Peter_Wright_2025.png"
  },
  {
    "id": "michael-smith",
    "name": "Michael Smith",
    "country": "ENG",
    "rank": 37,
    "seed": null,
    "nickname": "Bully Boy",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Michael_Smith_6-3_Steve_Lennon_-_Michael_Smith_-_2019249215712_2019-09-06_PDC_European_Darts_Matchplay_-_1108_-_B70I6125_%28cropped%29.jpg/500px-Michael_Smith_6-3_Steve_Lennon_-_Michael_Smith_-_2019249215712_2019-09-06_PDC_European_Darts_Matchplay_-_1108_-_B70I6125_%28cropped%29.jpg"
  },
  {
    "id": "karel-sedlacek",
    "name": "Karel Sedláček",
    "country": "CZE",
    "rank": 38,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Karel_Sedlacek_2025.png/500px-Karel_Sedlacek_2025.png"
  },
  {
    "id": "justin-hood",
    "name": "Justin Hood",
    "country": "ENG",
    "rank": 39,
    "seed": null,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Justin_Hood.png"
  },
  {
    "id": "jeffrey-de-graaf",
    "name": "Jeffrey de Graaf",
    "country": "SWE",
    "rank": 40,
    "seed": null,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/9/99/Jeffrey_de_Graaf_-_2024-12-29.png"
  },
  {
    "id": "sebastian-bia-ecki",
    "name": "Sebastian Białecki",
    "country": "POL",
    "rank": 41,
    "seed": null
  },
  {
    "id": "callan-rydz",
    "name": "Callan Rydz",
    "country": "ENG",
    "rank": 42,
    "seed": null,
    "nickname": "The Riot",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Callan_Rydz_2024.png"
  },
  {
    "id": "gabriel-clemens",
    "name": "Gabriel Clemens",
    "country": "GER",
    "rank": 43,
    "seed": null,
    "nickname": "The German Giant",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Gabriel_Clemens_2023_%28cropped%29.jpg/500px-Gabriel_Clemens_2023_%28cropped%29.jpg"
  },
  {
    "id": "kim-huybrechts",
    "name": "Kim Huybrechts",
    "country": "BEL",
    "rank": 44,
    "seed": null,
    "nickname": "The Hurricane",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Robert_Thornton_5-6_Kim_Huybrechts_-_Kim_Huybrechts_-_2019249214611_2019-09-06_PDC_European_Darts_Matchplay_-_0892_-_AK8I7790_%28cropped%29.jpg/500px-Robert_Thornton_5-6_Kim_Huybrechts_-_Kim_Huybrechts_-_2019249214611_2019-09-06_PDC_European_Darts_Matchplay_-_0892_-_AK8I7790_%28cropped%29.jpg"
  },
  {
    "id": "james-hurrell",
    "name": "James Hurrell",
    "country": "ENG",
    "rank": 45,
    "seed": null,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/a/a8/James_Hurrell.png"
  },
  {
    "id": "ricky-evans",
    "name": "Ricky Evans",
    "country": "ENG",
    "rank": 46,
    "seed": null,
    "nickname": "Rapid",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Ricky_Evans_2026.png/500px-Ricky_Evans_2026.png"
  },
  {
    "id": "brendan-dolan",
    "name": "Brendan Dolan",
    "country": "IRL",
    "rank": 47,
    "seed": null,
    "nickname": "The History Maker",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/BrendanDolan2019.jpg/500px-BrendanDolan2019.jpg"
  },
  {
    "id": "mickey-mansell",
    "name": "Mickey Mansell",
    "country": "IRL",
    "rank": 48,
    "seed": null,
    "nickname": "Clonoe Cyclone",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Mickey_Mansell.png/500px-Mickey_Mansell.png"
  },
  {
    "id": "madars-razma",
    "name": "Madars Razma",
    "country": "LVA",
    "rank": 49,
    "seed": null,
    "nickname": "Razmatazz",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Madars_Razma_2.png/500px-Madars_Razma_2.png"
  },
  {
    "id": "raymond-van-barneveld",
    "name": "Raymond van Barneveld",
    "country": "NED",
    "rank": 50,
    "seed": null,
    "nickname": "Barney",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Raymond_van_Barneveld_in_2019.png/500px-Raymond_van_Barneveld_in_2019.png"
  },
  {
    "id": "scott-williams",
    "name": "Scott Williams",
    "country": "ENG",
    "rank": 51,
    "seed": null,
    "nickname": "Shaggy",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Scott_Williams_2024.png/500px-Scott_Williams_2024.png"
  },
  {
    "id": "bradley-brooks",
    "name": "Bradley Brooks",
    "country": "ENG",
    "rank": 52,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Bradley_Brooks_2019-09-07_PDC_European_Darts_Matchplay_%28cropped%29.jpg/500px-Bradley_Brooks_2019-09-07_PDC_European_Darts_Matchplay_%28cropped%29.jpg"
  },
  {
    "id": "mensur-suljovic",
    "name": "Mensur Suljović",
    "country": "AUT",
    "rank": 53,
    "seed": null,
    "nickname": "The Gentle"
  },
  {
    "id": "keane-barry",
    "name": "Keane Barry",
    "country": "IRL",
    "rank": 54,
    "seed": null,
    "nickname": "Dynamite",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Keane_Barry_2025_%28cropped%29.png"
  },
  {
    "id": "connor-scutt",
    "name": "Connor Scutt",
    "country": "ENG",
    "rank": 55,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Connor_Scutt_PC.png/500px-Connor_Scutt_PC.png"
  },
  {
    "id": "alan-soutar",
    "name": "Alan Soutar",
    "country": "SCO",
    "rank": 56,
    "seed": null,
    "nickname": "Soots",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Alan_Soutar_2026_2.png/500px-Alan_Soutar_2026_2.png"
  },
  {
    "id": "richard-veenstra",
    "name": "Richard Veenstra",
    "country": "NED",
    "rank": 57,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Richard_veenstra-1520889677.jpeg/500px-Richard_veenstra-1520889677.jpeg"
  },
  {
    "id": "ritchie-edhouse",
    "name": "Ritchie Edhouse",
    "country": "ENG",
    "rank": 58,
    "seed": null,
    "nickname": "The Bull",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Ritchie_Edhouse_2024_2.png/500px-Ritchie_Edhouse_2024_2.png"
  },
  {
    "id": "ian-white",
    "name": "Ian White",
    "country": "ENG",
    "rank": 59,
    "seed": null,
    "nickname": "Diamond",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Ian_White_-_2017-09-10_PDC_German_Darts_Grand_Prix_%28cropped%29.jpg/500px-Ian_White_-_2017-09-10_PDC_German_Darts_Grand_Prix_%28cropped%29.jpg"
  },
  {
    "id": "rob-owen",
    "name": "Rob Owen",
    "country": "WAL",
    "rank": 60,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Robert_Owen.png/500px-Robert_Owen.png"
  },
  {
    "id": "maik-kuivenhoven",
    "name": "Maik Kuivenhoven",
    "country": "NED",
    "rank": 61,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Maik_Kuivenhoven_2019-09-06_PDC_European_Darts_Matchplay_%28cropped%29.jpg/500px-Maik_Kuivenhoven_2019-09-06_PDC_European_Darts_Matchplay_%28cropped%29.jpg"
  },
  {
    "id": "cristo-reyes",
    "name": "Cristo Reyes",
    "country": "ESP",
    "rank": 62,
    "seed": null,
    "nickname": "The Spartan"
  },
  {
    "id": "max-hopp",
    "name": "Max Hopp",
    "country": "GER",
    "rank": 63,
    "seed": null,
    "nickname": "Handsome",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93123.jpg/500px-2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93123.jpg"
  },
  {
    "id": "lukas-wenig",
    "name": "Lukas Wenig",
    "country": "GER",
    "rank": 65,
    "seed": null
  },
  {
    "id": "cam-crabtree",
    "name": "Cam Crabtree",
    "country": "ENG",
    "rank": 67,
    "seed": null
  },
  {
    "id": "tommy-morris",
    "name": "Tommy Morris",
    "country": "ENG",
    "rank": 69,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Tommy_Morris.png/500px-Tommy_Morris.png"
  },
  {
    "id": "mario-vandenbogaerde",
    "name": "Mario Vandenbogaerde",
    "country": "BEL",
    "rank": 71,
    "seed": null,
    "nickname": "Super Mario",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/2/21/Mario_Vandenbogaerde.png"
  },
  {
    "id": "beau-greaves",
    "name": "Beau Greaves",
    "country": "ENG",
    "rank": 73,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Beau_Greaves_2026.png/500px-Beau_Greaves_2026.png"
  },
  {
    "id": "tom-sykes",
    "name": "Tom Sykes",
    "country": "ENG",
    "rank": 74,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Tom_Sykes.png/500px-Tom_Sykes.png"
  },
  {
    "id": "tom-bissell",
    "name": "Tom Bissell",
    "country": "ENG",
    "rank": 76,
    "seed": null
  },
  {
    "id": "charlie-manby",
    "name": "Charlie Manby",
    "country": "ENG",
    "rank": 78,
    "seed": null
  },
  {
    "id": "darryl-pilgrim",
    "name": "Darryl Pilgrim",
    "country": "ENG",
    "rank": 79,
    "seed": null
  },
  {
    "id": "cor-dekker",
    "name": "Cor Dekker",
    "country": "NOR",
    "rank": 80,
    "seed": null
  },
  {
    "id": "christian-kist",
    "name": "Christian Kist",
    "country": "NED",
    "rank": 81,
    "seed": null,
    "nickname": "The Lipstick",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/0/02/Christian_Kist_-_TOTO_Dutch_Open_Darts_2023.jpg"
  },
  {
    "id": "joe-hunt",
    "name": "Joe Hunt",
    "country": "ENG",
    "rank": 84,
    "seed": null
  },
  {
    "id": "henry-coates",
    "name": "Henry Coates",
    "country": "ENG",
    "rank": 85,
    "seed": null
  },
  {
    "id": "jim-long",
    "name": "Jim Long",
    "country": "CAN",
    "rank": 86,
    "seed": null
  },
  {
    "id": "darius-labanauskas",
    "name": "Darius Labanauskas",
    "country": "LTU",
    "rank": 87,
    "seed": null,
    "nickname": "Lucky D"
  },
  {
    "id": "jimmy-van-schie",
    "name": "Jimmy van Schie",
    "country": "NED",
    "rank": 89,
    "seed": null,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Jimmy_van_Schie_%28cropped%29.png"
  },
  {
    "id": "alexander-merkx",
    "name": "Alexander Merkx",
    "country": "NED",
    "rank": 91,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Alexander_Merkx.png/500px-Alexander_Merkx.png"
  },
  {
    "id": "leon-weber",
    "name": "Leon Weber",
    "country": "GER",
    "rank": 92,
    "seed": null
  },
  {
    "id": "owen-bates",
    "name": "Owen Bates",
    "country": "ENG",
    "rank": 96,
    "seed": null
  },
  {
    "id": "adam-gawlas",
    "name": "Adam Gawlas",
    "country": "CZE",
    "rank": 98,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Adam_Gawlas.jpg/500px-Adam_Gawlas.jpg"
  },
  {
    "id": "jurjen-van-der-velde",
    "name": "Jurjen van der Velde",
    "country": "NED",
    "rank": 99,
    "seed": null,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Jurjen_van_der_Velde.png"
  },
  {
    "id": "greg-ritchie",
    "name": "Greg Ritchie",
    "country": "SCO",
    "rank": 100,
    "seed": null
  },
  {
    "id": "jeffrey-de-zwaan",
    "name": "Jeffrey de Zwaan",
    "country": "NED",
    "rank": 101,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Jeffrey_de_Zwaan_PDC_European_Darts_Matchplay_2019_%28cropped%29.jpg/500px-Jeffrey_de_Zwaan_PDC_European_Darts_Matchplay_2019_%28cropped%29.jpg"
  },
  {
    "id": "derek-coulson",
    "name": "Derek Coulson",
    "country": "WAL",
    "rank": 116,
    "seed": null
  },
  {
    "id": "rusty-jake-rodriguez",
    "name": "Rusty-Jake Rodriguez",
    "country": "AUT",
    "rank": 118,
    "seed": null
  },
  {
    "id": "anton-ostlund",
    "name": "Anton Östlund",
    "country": "SWE",
    "rank": 131,
    "seed": null
  },
  {
    "id": "daniel-klose",
    "name": "Daniel Klose",
    "country": "GER",
    "rank": 135,
    "seed": null
  },
  {
    "id": "paolo-nebrida",
    "name": "Paolo Nebrida",
    "country": "PHI",
    "rank": 138,
    "seed": null,
    "photo": "https://upload.wikimedia.org/wikipedia/commons/6/65/Paolo_Nebrida_-_22.12.2024.png"
  },
  {
    "id": "paul-krohne",
    "name": "Paul Krohne",
    "country": "GER",
    "rank": 145,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Paul_Krohne_%28Dutch_Open_2026%29.png/500px-Paul_Krohne_%28Dutch_Open_2026%29.png"
  },
  {
    "id": "archie-self",
    "name": "Archie Self",
    "country": "ENG",
    "rank": 151,
    "seed": null
  },
  {
    "id": "adam-sevada",
    "name": "Adam Sevada",
    "country": "USA",
    "rank": 158,
    "seed": null
  },
  {
    "id": "lisa-ashton",
    "name": "Lisa Ashton",
    "country": "ENG",
    "rank": 158,
    "seed": null,
    "nickname": "The Lancashire Rose",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Lisa_Ashton_2025.png"
  },
  {
    "id": "raymond-smith",
    "name": "Raymond Smith",
    "country": "AUS",
    "rank": 158,
    "seed": null
  },
  {
    "id": "andras-borbely",
    "name": "András Borbély",
    "country": "HUN",
    "rank": 188,
    "seed": null
  },
  {
    "id": "jamai-van-den-herik",
    "name": "Jamai van den Herik",
    "country": "NED",
    "rank": 223,
    "seed": null
  },
  {
    "id": "jesus-salate",
    "name": "Jesús Salate",
    "country": "ARG",
    "rank": 228,
    "seed": null
  },
  {
    "id": "ben-robb",
    "name": "Ben Robb",
    "country": "NZL",
    "rank": null,
    "seed": null
  },
  {
    "id": "brayden-hall",
    "name": "Brayden Hall",
    "country": "CAN",
    "rank": null,
    "seed": null
  },
  {
    "id": "brody-klinge",
    "name": "Brody Klinge",
    "country": "AUS",
    "rank": null,
    "seed": null
  },
  {
    "id": "carl-wilson",
    "name": "Carl Wilson",
    "country": "ENG",
    "rank": null,
    "seed": null
  },
  {
    "id": "daniel-larsson",
    "name": "Daniel Larsson",
    "country": "SWE",
    "rank": null,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Daniel_Larsson_Darts_Actueel_2022.jpg/500px-Daniel_Larsson_Darts_Actueel_2022.jpg"
  },
  {
    "id": "david-cameron",
    "name": "David Cameron",
    "country": "CAN",
    "rank": null,
    "seed": null
  },
  {
    "id": "david-fidler",
    "name": "David Fidler",
    "country": "CZE",
    "rank": null,
    "seed": null
  },
  {
    "id": "david-munyua",
    "name": "David Munyua",
    "country": "KEN",
    "rank": null,
    "seed": null
  },
  {
    "id": "dawid-herberg",
    "name": "Dawid Herberg",
    "country": "POL",
    "rank": null,
    "seed": null
  },
  {
    "id": "fallon-sherrock",
    "name": "Fallon Sherrock",
    "country": "ENG",
    "rank": null,
    "seed": null,
    "nickname": "Queen of the Palace",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Fallon_Sherrock_-_2022_%28cropped%29.jpg/500px-Fallon_Sherrock_-_2022_%28cropped%29.jpg"
  },
  {
    "id": "fred-krueger",
    "name": "Fred Krueger",
    "country": "USA",
    "rank": null,
    "seed": null
  },
  {
    "id": "gary-mawson",
    "name": "Gary Mawson",
    "country": "USA",
    "rank": null,
    "seed": null
  },
  {
    "id": "gemma-hayter",
    "name": "Gemma Hayter",
    "country": "ENG",
    "rank": null,
    "seed": null
  },
  {
    "id": "haruki-muramatsu",
    "name": "Haruki Muramatsu",
    "country": "JPN",
    "rank": null,
    "seed": null
  },
  {
    "id": "christian-perez",
    "name": "Christian Perez",
    "country": "PHI",
    "rank": null,
    "seed": null
  },
  {
    "id": "jack-drayton",
    "name": "Jack Drayton",
    "country": "ENG",
    "rank": null,
    "seed": null
  },
  {
    "id": "jose-marques",
    "name": "José Marques",
    "country": "POR",
    "rank": null,
    "seed": null
  },
  {
    "id": "kam-weng-cheng",
    "name": "Kam Weng Cheng",
    "country": "MAC",
    "rank": null,
    "seed": null
  },
  {
    "id": "kaya-baysal",
    "name": "Kaya Baysal",
    "country": "TUR",
    "rank": null,
    "seed": null
  },
  {
    "id": "lihao-wen",
    "name": "Lihao Wen",
    "country": "CHN",
    "rank": null,
    "seed": null
  },
  {
    "id": "lok-yin-lee",
    "name": "Lok Yin Lee",
    "country": "HKG",
    "rank": null,
    "seed": null
  },
  {
    "id": "mal-cuming",
    "name": "Mal Cuming",
    "country": "AUS",
    "rank": null,
    "seed": null
  },
  {
    "id": "man-lok-leung",
    "name": "Man Lok Leung",
    "country": "HKG",
    "rank": null,
    "seed": null,
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Hugo_Leung_%28cropped%29.jpg/500px-Hugo_Leung_%28cropped%29.jpg"
  },
  {
    "id": "motomu-sakai",
    "name": "Motomu Sakai",
    "country": "JPN",
    "rank": null,
    "seed": null
  },
  {
    "id": "nitin-kumar",
    "name": "Nitin Kumar",
    "country": "IND",
    "rank": null,
    "seed": null
  },
  {
    "id": "rudie-van-staden",
    "name": "Rudie van Staden",
    "country": "RSA",
    "rank": null,
    "seed": null
  },
  {
    "id": "ryuta-arihara",
    "name": "Ryuta Arihara",
    "country": "JPN",
    "rank": null,
    "seed": null
  },
  {
    "id": "stef-kosters",
    "name": "Stef Kosters",
    "country": "NED",
    "rank": null,
    "seed": null
  },
  {
    "id": "vicky-pruim",
    "name": "Vicky Pruim",
    "country": "SWE",
    "rank": null,
    "seed": null
  }
];

export const matches: Match[] = [
  {
    "id": 1,
    "a": "joe-cullen",
    "b": "tommy-morris",
    "day": "Pátek 11. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 2,
    "a": "max-hopp",
    "b": "greg-ritchie",
    "day": "Pátek 11. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 3,
    "a": "luke-littler",
    "b": "christian-kist",
    "day": "Pátek 11. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 4,
    "a": "jeffrey-de-graaf",
    "b": "david-fidler",
    "day": "Pátek 11. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 5,
    "a": "scott-williams",
    "b": "jeffrey-de-zwaan",
    "day": "Sobota 12. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 6,
    "a": "cameron-menzies",
    "b": "jack-drayton",
    "day": "Sobota 12. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 7,
    "a": "callan-rydz",
    "b": "kaya-baysal",
    "day": "Sobota 12. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 8,
    "a": "wessel-nijman",
    "b": "jamai-van-den-herik",
    "day": "Sobota 12. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 9,
    "a": "maik-kuivenhoven",
    "b": "adam-sevada",
    "day": "Sobota 12. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 10,
    "a": "niels-zonneveld",
    "b": "gary-mawson",
    "day": "Sobota 12. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 11,
    "a": "james-wade",
    "b": "beau-greaves",
    "day": "Sobota 12. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 12,
    "a": "gabriel-clemens",
    "b": "mal-cuming",
    "day": "Sobota 12. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 13,
    "a": "ian-white",
    "b": "kam-weng-cheng",
    "day": "Neděle 13. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 14,
    "a": "connor-scutt",
    "b": "carl-wilson",
    "day": "Neděle 13. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 15,
    "a": "andrew-gilding",
    "b": "lok-yin-lee",
    "day": "Neděle 13. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 16,
    "a": "chris-dobey",
    "b": "cor-dekker",
    "day": "Neděle 13. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 17,
    "a": "madars-razma",
    "b": "paolo-nebrida",
    "day": "Neděle 13. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 18,
    "a": "lukas-wenig",
    "b": "vicky-pruim",
    "day": "Neděle 13. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 19,
    "a": "gian-van-veen",
    "b": "fred-krueger",
    "day": "Neděle 13. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 20,
    "a": "gary-anderson",
    "b": "jurjen-van-der-velde",
    "day": "Neděle 13. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 21,
    "a": "kim-huybrechts",
    "b": "haruki-muramatsu",
    "day": "Pondělí 14. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 22,
    "a": "rob-cross",
    "b": "derek-coulson",
    "day": "Pondělí 14. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 23,
    "a": "ross-smith",
    "b": "rusty-jake-rodriguez",
    "day": "Pondělí 14. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 24,
    "a": "michael-smith",
    "b": "brody-klinge",
    "day": "Pondělí 14. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 25,
    "a": "justin-hood",
    "b": "daniel-larsson",
    "day": "Úterý 15. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 26,
    "a": "daryl-gurney",
    "b": "andras-borbely",
    "day": "Úterý 15. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 27,
    "a": "alan-soutar",
    "b": "alexander-merkx",
    "day": "Úterý 15. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 28,
    "a": "ryan-searle",
    "b": "tom-sykes",
    "day": "Úterý 15. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 29,
    "a": "cristo-reyes",
    "b": "archie-self",
    "day": "Úterý 15. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 30,
    "a": "james-hurrell",
    "b": "charlie-manby",
    "day": "Úterý 15. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 31,
    "a": "jonny-clayton",
    "b": "joe-hunt",
    "day": "Úterý 15. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 32,
    "a": "damon-heta",
    "b": "anton-ostlund",
    "day": "Úterý 15. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 33,
    "a": "sebastian-bia-ecki",
    "b": "christian-perez",
    "day": "Středa 16. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 34,
    "a": "rob-owen",
    "b": "david-cameron",
    "day": "Středa 16. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 35,
    "a": "kevin-doets",
    "b": "dawid-herberg",
    "day": "Středa 16. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 36,
    "a": "josh-rock",
    "b": "adam-gawlas",
    "day": "Středa 16. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 37,
    "a": "karel-sedlacek",
    "b": "david-munyua",
    "day": "Středa 16. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 38,
    "a": "raymond-van-barneveld",
    "b": "gemma-hayter",
    "day": "Středa 16. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 39,
    "a": "luke-humphries",
    "b": "owen-bates",
    "day": "Středa 16. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 40,
    "a": "niko-springer",
    "b": "tom-bissell",
    "day": "Středa 16. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 41,
    "a": "mensur-suljovic",
    "b": "stef-kosters",
    "day": "Čtvrtek 17. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 42,
    "a": "ritchie-edhouse",
    "b": "darius-labanauskas",
    "day": "Čtvrtek 17. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 43,
    "a": "dirk-van-duijvenbode",
    "b": "rudie-van-staden",
    "day": "Čtvrtek 17. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 44,
    "a": "stephen-bunting",
    "b": "motomu-sakai",
    "day": "Čtvrtek 17. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 45,
    "a": "bradley-brooks",
    "b": "paul-krohne",
    "day": "Čtvrtek 17. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 46,
    "a": "jermaine-wattimena",
    "b": "jesus-salate",
    "day": "Čtvrtek 17. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 47,
    "a": "gerwyn-price",
    "b": "raymond-smith",
    "day": "Čtvrtek 17. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 48,
    "a": "ricky-evans",
    "b": "darryl-pilgrim",
    "day": "Čtvrtek 17. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 49,
    "a": "brendan-dolan",
    "b": "ryuta-arihara",
    "day": "Pátek 18. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 50,
    "a": "ryan-joyce",
    "b": "leon-weber",
    "day": "Pátek 18. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 51,
    "a": "peter-wright",
    "b": "henry-coates",
    "day": "Pátek 18. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 52,
    "a": "martin-schindler",
    "b": "mario-vandenbogaerde",
    "day": "Pátek 18. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 53,
    "a": "mickey-mansell",
    "b": "cam-crabtree",
    "day": "Pátek 18. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 54,
    "a": "keane-barry",
    "b": "fallon-sherrock",
    "day": "Pátek 18. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 55,
    "a": "michael-van-gerwen",
    "b": "jose-marques",
    "day": "Pátek 18. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 56,
    "a": "william-o-connor",
    "b": "lihao-wen",
    "day": "Pátek 18. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 57,
    "a": "richard-veenstra",
    "b": "man-lok-leung",
    "day": "Sobota 19. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 58,
    "a": "dave-chisnall",
    "b": "lisa-ashton",
    "day": "Sobota 19. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 59,
    "a": "krzysztof-ratajski",
    "b": "jim-long",
    "day": "Sobota 19. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 60,
    "a": "danny-noppert",
    "b": "brayden-hall",
    "day": "Sobota 19. 12.",
    "slot": "odpoledne",
    "time": "13:30"
  },
  {
    "id": 61,
    "a": "mike-de-decker",
    "b": "nitin-kumar",
    "day": "Sobota 19. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 62,
    "a": "ricardo-pietreczko",
    "b": "daniel-klose",
    "day": "Sobota 19. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 63,
    "a": "nathan-aspinall",
    "b": "jimmy-van-schie",
    "day": "Sobota 19. 12.",
    "slot": "večer",
    "time": "20:00"
  },
  {
    "id": 64,
    "a": "luke-woodhouse",
    "b": "ben-robb",
    "day": "Sobota 19. 12.",
    "slot": "večer",
    "time": "20:00"
  }
];
