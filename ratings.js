// All-time player ratings, persisted to data/ratings.json.
// Players are keyed by lower-cased name (there are no accounts). Each player
// has an Elo rating plus win/game counts per game type.

const fs = require('fs');
const path = require('path');

const FILE = process.env.RATINGS_FILE || path.join(__dirname, 'data', 'ratings.json');
const START_RATING = 1000;
const K = 32;

let db = { players: {} };
try {
  db = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  if (!db.players) db.players = {};
} catch (e) {
  if (e.code !== 'ENOENT') console.error('Could not read ratings file, starting fresh:', e.message);
}

let saveTimer = null;
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      fs.mkdirSync(path.dirname(FILE), { recursive: true });
      const tmp = FILE + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
      fs.renameSync(tmp, FILE);
    } catch (e) {
      console.error('Failed to save ratings:', e.message);
    }
  }, 500);
}

const keyOf = name => String(name || '').trim().toLowerCase();

function statFor(p, game) {
  const key = keyOf(p.name);
  const player = db.players[key] ??= { name: p.name, avatar: p.avatar ?? 0, games: {} };
  player.name = p.name;
  player.avatar = p.avatar ?? player.avatar ?? 0;
  player.lastPlayed = Date.now();
  return player.games[game] ??= { rating: START_RATING, games: 0, wins: 0 };
}

// Drop entries without a name and duplicate names (e.g. an id left over from a reconnect).
function dedupe(list, seen = new Set()) {
  return list.filter(p => {
    const k = keyOf(p?.name);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

const expected = (ra, rb) => 1 / (1 + Math.pow(10, (rb - ra) / 400));

function finish(game, entries, deltas, winnerSet) {
  const changes = entries.map((p, i) => {
    const s = statFor(p, game);
    s.rating += deltas[i];
    s.games++;
    if (winnerSet.has(i)) s.wins++;
    return { id: p.id, name: p.name, game, rating: Math.round(s.rating), delta: Math.round(deltas[i]) };
  });
  scheduleSave();
  return changes;
}

// Free-for-all result. `groups` is ordered best → worst; players in the same
// group tied. Each player is items like { id, name, avatar }. Uses pairwise
// Elo with K split across opponents, so one game moves a rating by at most ~K.
function recordRanked(game, groups) {
  const seen = new Set();
  groups = groups.map(g => dedupe(g, seen)).filter(g => g.length);
  const entries = groups.flat();
  if (entries.length < 2) return [];
  const place = entries.map((_, i) => groups.findIndex(g => g.includes(entries[i])));
  const ratings = entries.map(p => statFor(p, game).rating);
  const k = K / (entries.length - 1);
  const deltas = entries.map(() => 0);
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const score = place[i] < place[j] ? 1 : place[i] === place[j] ? 0.5 : 0;
      const d = k * (score - expected(ratings[i], ratings[j]));
      deltas[i] += d;
      deltas[j] -= d;
    }
  }
  const winners = groups.length > 1 ? new Set(entries.map((p, i) => i).filter(i => place[i] === 0)) : new Set();
  return finish(game, entries, deltas, winners);
}

// Team result: every winner gains and every loser loses the same amount,
// based on the two teams' average ratings.
function recordTeams(game, winners, losers) {
  const seen = new Set();
  winners = dedupe(winners, seen);
  losers = dedupe(losers, seen);
  if (!winners.length || !losers.length) return [];
  const avg = list => list.reduce((s, p) => s + statFor(p, game).rating, 0) / list.length;
  const d = K * (1 - expected(avg(winners), avg(losers)));
  const entries = [...winners, ...losers];
  const deltas = entries.map((_, i) => (i < winners.length ? d : -d));
  return finish(game, entries, deltas, new Set(winners.map((_, i) => i)));
}

function leaderboard() {
  return {
    startRating: START_RATING,
    players: Object.values(db.players).map(p => ({
      name: p.name,
      avatar: p.avatar ?? 0,
      games: Object.fromEntries(Object.entries(p.games).map(([g, s]) =>
        [g, { rating: Math.round(s.rating), games: s.games, wins: s.wins }])),
    })),
  };
}

module.exports = { recordRanked, recordTeams, leaderboard };
