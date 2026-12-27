import { highlights } from "../repo.js";
import { render } from "./render.js";

export function movieData(full, release) {
  const [owner, name] = full.split("/");
  return {
    owner, name, full, about: "", license: "", stars: 0, forks: 0, languages: [],
    features: [], install: "", code: null, topics: [], created: "", avatar: null,
    shot: null, faces: [], crowd: 0, more: false,
    release: { name: release.tag_name, date: release.published_at, changes: highlights(release.body) },
  };
}

export async function publish(event, full, token, draw = render) {
  const id = event.release?.id;
  if (event.action !== "published" || event.repository?.full_name !== full ||
      !/^[\w-]+\/[\w.-]+$/.test(full) || !Number.isSafeInteger(id) || id < 1) {
    throw new Error("Expected a published release from the current repository");
  }
  if (!token) throw new Error("Missing GitHub token");
  const path = `repos/${full}/releases/${id}`;
  const headers = { Authorization: "Bearer " + token };
  const response = await fetch("https://api.github.com/" + path, { headers, redirect: "error" });
  if (!response.ok) throw new Error("Cannot read the release: HTTP " + response.status);
  const release = await response.json();
  if (release.id !== id || release.draft || release.tag_name !== event.release.tag_name) {
    throw new Error("The release has changed");
  }
  if (release.assets.some((asset) => asset.name === "repofilm.gif")) return "Keeping existing repofilm.gif";
  if (release.immutable) throw new Error("Cannot add a GIF to an immutable release");
  const body = await draw(movieData(full, release));
  const result = await fetch(`https://uploads.github.com/${path}/assets?name=repofilm.gif`, {
    method: "POST", headers: { ...headers, "Content-Type": "image/gif" }, body, redirect: "error",
  });
  if (result.status !== 201) throw new Error("Cannot attach repofilm.gif: HTTP " + result.status);
  return "Attached repofilm.gif";
}
