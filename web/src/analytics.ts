import { inject, pageview } from "@vercel/analytics";

// Brink uses hash routes and query-based game modes. Record the screen name
// without including invite codes, game IDs, replay URLs or sign-in tokens.
export function startAnalytics() {
  inject({ mode: "production", disableAutoTrack: true });
  let previous: string | undefined;
  function record() {
    const query = new URLSearchParams(location.search);
    const mode = ["learn", "practice", "sandbox", "play", "game"].find(key => query.has(key));
    const screen = location.hash.split("/")[1] ?? "";
    const route = mode ?? (["signin", "me", "new", "practice", "join", "g"].includes(screen) ? screen : "");
    const path = "/" + route;
    if (path === previous) return;
    previous = path;
    pageview({ path, route: path });
  }
  record();
  window.addEventListener("hashchange", record);
}
