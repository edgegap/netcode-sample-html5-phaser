// Matchmaker settings. Fill these in after running scripts/edgegap-setup.mjs (it prints the URL and token; the dashboard shows them too),
// or put them in config.local.js next to this file (git-ignored, same shape), or pass ?mm=<url>&token=<token> in the page URL.
//
// The Auth Token is the matchmaker's client token: it is made to ship in game clients and gives
// no access to your Edgegap account. Never put your Edgegap API token here.
export default {
  matchmakerUrl: "",
  matchmakerToken: "",
  profile: "splat-arena", // the matchmaker profile name in matchmaker/splat-arena.json
};
