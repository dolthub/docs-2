// Shared Tailwind config for all three sites, loaded by the `@config`
// directive in shared/styles/global.css.
//
// Tailwind v4 is configured in CSS, but @dolthub/react-components still ships
// its theme (the DoltHub color palette, fonts, and utility plugins) as a v3
// JavaScript config via mergeConfig, so we keep loading it through v4's
// legacy `@config` support.
//
// Relative `content` paths resolve from this file's directory. Each site's
// own src/ is picked up by v4's automatic source detection (it scans the Vite
// root, i.e. the site directory, skipping .gitignore'd paths), so only the
// shared components need listing here.
//
// v4 ignores `borderColor.DEFAULT`; the default border color is set in
// global.css instead.
import { mergeConfig } from "@dolthub/react-components";

export default mergeConfig({
  content: ["../components/**/*.{js,jsx,ts,tsx}"],
});
