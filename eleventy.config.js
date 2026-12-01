import { RenderPlugin } from "@11ty/eleventy";

export default function (config) {
  config.addPlugin(RenderPlugin);
  config.addPassthroughCopy("assets");
  config.addPassthroughCopy("site/favicon.svg");
  config.addFilter("hasDay", (days, number) => days.some(day => day.number === number));
  config.addWatchTarget("screenshots/");
  config.addWatchTarget("README.md");
  config.addPassthroughCopy("site/style.css");
  config.addPassthroughCopy({ "screenshots/*.{[pP][nN][gG],[jJ][pP][gG],[jJ][pP][eE][gG],[wW][eE][bB][pP]}": "screenshots" });
  return { dir: { input: "site", output: "_site" } };
}
