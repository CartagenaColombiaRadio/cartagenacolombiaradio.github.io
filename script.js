document.getElementById("year").textContent = new Date().getFullYear();

const statusUrl = "https://morcast.caster.fm:16766/admin/publicstats.json";
const artistNode = document.getElementById("now-playing-artist");
const titleNode = document.getElementById("now-playing-title");
const remixNode = document.getElementById("now-playing-remix");
const statusNode = document.getElementById("now-playing-status");
const artworkLinkNode = document.getElementById("now-playing-artwork-link");
const artworkNode = document.getElementById("now-playing-artwork");
const placeholderNode = document.getElementById("now-playing-placeholder");
const statusDotNode = document.getElementById("status-dot");
const recentNode = document.getElementById("recent");
const recentListNode = document.getElementById("recent-list");
let lastArtworkKey = "";
let lastTitle = "";
let failedRefreshes = 0;
let refreshing = false;
const refreshInterval = 5000;

function getCurrentStream(data) {
  const stats = Array.isArray(data)
    ? data.find((entry) => entry?.source) ?? data.find((entry) => entry?.name === "icestats")
    : data;
  const sources = stats?.source;
  if (Array.isArray(sources)) return sources[0] ?? null;
  if (sources && typeof sources === "object") return Object.values(sources)[0] ?? null;
  return null;
}

function splitTrack(rawTitle) {
  const clean = String(rawTitle ?? "")
    .trim()
    .replace(/^\d{1,2}:\d{2}\s*:\s*/, "");
  const separator = clean.indexOf(" - ");
  if (separator < 0) return { artist: "Cartagena Colombia Radio", title: clean, remix: "" };

  const artist = clean.slice(0, separator).trim();
  let title = clean.slice(separator + 3).trim();
  let remix = "";
  const remixMatch = title.match(/\s+\(([^()]*)\)\s*$/);
  if (remixMatch) {
    remix = remixMatch[1].trim();
    title = title.slice(0, remixMatch.index).trim();
  }
  return { artist, title, remix };
}

function normalizeForArtwork(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function refreshArtwork(track) {
  const key = `${track.artist}|${track.title}|${track.remix}`;
  if (key === lastArtworkKey) return;
  lastArtworkKey = key;
  artworkLinkNode.hidden = true;
  placeholderNode.hidden = false;

  const artist = normalizeForArtwork(track.artist);
  const requestedTitle = normalizeForArtwork([track.title, track.remix].filter(Boolean).join(" "));
  if (!artist || !requestedTitle) return;

  try {
    const searchUrl = new URL("https://itunes.apple.com/search");
    searchUrl.search = new URLSearchParams({
      term: `${track.artist} ${track.title} ${track.remix}`.trim(),
      entity: "song",
      country: "co",
      limit: "10"
    });
    const response = await fetch(searchUrl, { cache: "force-cache" });
    if (!response.ok) throw new Error(`Artwork search HTTP ${response.status}`);
    const data = await response.json();
    const match = data.results?.find((result) =>
      normalizeForArtwork(result.artistName).includes(artist) &&
      normalizeForArtwork(result.trackName) === requestedTitle &&
      result.artworkUrl100 &&
      result.trackViewUrl
    );
    if (!match || key !== lastArtworkKey) return;

    artworkNode.onerror = () => {
      if (key !== lastArtworkKey) return;
      artworkLinkNode.hidden = true;
      placeholderNode.hidden = false;
    };
    artworkNode.src = match.artworkUrl100.replace("100x100", "300x300");
    artworkNode.alt = `Carátula de ${track.artist} — ${track.title}${track.remix ? ` (${track.remix})` : ""}`;
    artworkLinkNode.href = match.trackViewUrl;
    artworkLinkNode.hidden = false;
    placeholderNode.hidden = true;
  } catch {
    // Keep the station artwork placeholder when no exact catalog match is available.
  }
}

function renderRecent(stream, currentTitle) {
  const tracks = stream?.playlist?.playlist?.track;
  const recent = (Array.isArray(tracks) ? tracks : [])
    .map((entry) => entry?.title)
    .filter((title) => title && title !== currentTitle)
    .slice(-3)
    .reverse();
  recentListNode.replaceChildren(...recent.map((rawTitle) => {
    const track = splitTrack(rawTitle);
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const artist = document.createElement("span");
    title.textContent = track.title + (track.remix ? ` (${track.remix})` : "");
    artist.textContent = ` ${track.artist}`;
    item.append(title, artist);
    return item;
  }));
  recentNode.hidden = recent.length === 0;
}

async function refreshNowPlaying() {
  if (refreshing) return;
  refreshing = true;
  try {
    const response = await fetch(statusUrl, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const stream = getCurrentStream(data);
    const currentTitle = stream?.["display-title"] || stream?.metadata?.x_icy_title || "";
    if (!currentTitle) throw new Error("No current track metadata");
    failedRefreshes = 0;
    if (currentTitle === lastTitle) return;
    lastTitle = currentTitle;

    const track = splitTrack(currentTitle);
    artistNode.textContent = track.artist || "Cartagena Colombia Radio";
    titleNode.textContent = track.title || "En vivo";
    remixNode.textContent = track.remix || "";
    remixNode.hidden = !track.remix;
    statusNode.textContent = "Al aire";
    statusDotNode.classList.add("is-live");
    renderRecent(stream, currentTitle);
    void refreshArtwork(track);
  } catch {
    // Un fallo aislado no borra la canción que ya se muestra.
    failedRefreshes += 1;
    if (lastTitle && failedRefreshes < 3) return;
    lastTitle = "";
    statusNode.textContent = "Sin información de la señal";
    statusDotNode.classList.remove("is-live");
    artistNode.textContent = "Cartagena Colombia Radio";
    titleNode.textContent = "Radio en línea";
    remixNode.hidden = true;
    recentNode.hidden = true;
    artworkLinkNode.hidden = true;
    placeholderNode.hidden = false;
    lastArtworkKey = "";
  } finally {
    refreshing = false;
  }
}

refreshNowPlaying();
window.setInterval(refreshNowPlaying, refreshInterval);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) void refreshNowPlaying();
});
