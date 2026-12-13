// Edit the JSON array below or run npm run admin.
const achievementRows = [
  {
    "title": "Two-time Global Nominee",
    "description": "I was named a NASA Space Apps Challenge Global Nominee in both 2023 and 2024.",
    "date": "2023 & 2024",
    "model": "globe",
    "event": "NASA Space Apps Challenge"
  },
  {
    "title": "Regional bronze",
    "description": "I placed third in the Trivandrum district regional competition.",
    "date": "",
    "model": "cup",
    "event": "NASA Space Apps Challenge"
  }
];

const awards=achievementRows.map(a=>[a.title,a.description,a.model]);
const awardDates=achievementRows.map(a=>a.date);
const trophyHeading=achievementRows.every(a=>a.event===achievementRows[0].event) && achievementRows[0]?.event || 'Achievements';
