document.getElementById("year").textContent = new Date().getFullYear();

const statusUrl = "https://morcast.caster.fm:16766/admin/publicstats.json";
const artistNode = document.getElementById("now-playing-artist");
const titleNode = document.getElementById("now-playing-title");
const remixNode = document.getElementById("now-playing-remix");
const statusNode = document.getElementById("now-playing-status");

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

async function refreshNowPlaying() {
  try {
    const response = await fetch(statusUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const stream = getCurrentStream(data);
    const currentTitle = stream?.["display-title"] || stream?.metadata?.x_icy_title || "";
    if (!currentTitle) throw new Error("No current track metadata");

    const track = splitTrack(currentTitle);
    artistNode.textContent = track.artist || "Cartagena Colombia Radio";
    titleNode.textContent = track.title || "En vivo";
    remixNode.textContent = track.remix ? `Remix · ${track.remix}` : "";
    remixNode.hidden = !track.remix;
    statusNode.textContent = "En vivo";
  } catch {
    statusNode.textContent = "Reproductor en vivo";
  }
}

refreshNowPlaying();
window.setInterval(refreshNowPlaying, 15000);
