export const dynamic = "force-static";

const BASE = "https://use-imperative-handle.levkovich.dev";

const PATHS = [
    "/",
    "/advanced/",
    "/base/",
    "/base/ref/",
    "/before-init/correct/",
    "/before-init/wrong/",
    "/deps-empty/correct/",
    "/deps-empty/wrong/",
    "/deps-not-correct/correct/",
    "/deps-not-correct/wrong/",
    "/ref-modification/correct/",
    "/ref-modification/wrong/",
    "/state-animation-sync/correct/",
    "/state-animation-sync/wrong/",
];

export default function sitemap() {
    return PATHS.map((path) => ({url: `${BASE}${path}`}));
}
