// The Rovo mark's artwork: four flat polygons, one per facet.
//
// **Its own module, importing nothing**, because two unlike things need the same
// points and one of them has to stay light:
//
//   - `src/scene/standees.js` extrudes them into the standee on the office sill.
//   - `src/ui/marks.js` turns them into the 2D picker tile.
//
// One copy, so the statue and the tile cannot disagree about what the mark looks
// like. The shapes cannot simply live in `standees.js` and be imported from
// there, and the reason is not tidiness: `marks.js` is reachable from
// `debuglog.html` through `src/debug/event-row.js`, and that page carries no
// import map and never loads three.js on purpose — it has to answer "what is
// actually arriving?" on a machine where the room is too broken to draw. An
// import of `three` anywhere in that graph fails module resolution and takes the
// whole page down, silently as far as `npm test` is concerned, because Node
// resolves `three` from `node_modules` and only a browser does not.
// `test/debuglog-no-three.test.js` is what notices.
//
// The artwork is Atlassian's own Rovo mark — the four-facet hexagon — in four
// flat colours from the Atlassian brand palette. The polygons are traced from
// UXWing's rendering of that same mark (https://uxwing.com/atlassian-rovo-icon/)
// rather than lifted out of a kit SVG. It is Atlassian's trademark, excluded from
// the Apache-2.0 grant; NOTICE and docs/developer/visual-assets.md record where it
// came from and on
// what basis it ships.
//
// Rovo's source SVG draws 6 overlapping shapes — a painter's-algorithm icon
// where later paths cover earlier ones (three separate purple facets, for
// instance, only make sense with a paint order in mind). Extruding those verbatim
// gave slabs that overlapped along nearly their whole depth with nowhere honest
// to put a seam, and no amount of nudging them apart in z read as anything but an
// exploded diagram of the icon.
//
// So this is not the source paths: it is the icon rasterized in its own paint
// order, then each of the 4 colours that actually reach the surface — blue,
// purple, orange and green — traced back out as one solid polygon apiece. They
// tile edge to edge with no overlap, the way the flat icon actually reads, which
// is what lets the standee extrude each one as an ordinary full-depth solid and
// what lets the picker tile paint them in list order without a facet occluding
// its neighbour.
//
// Plain point data, not SVG: this app has no build step, and the coplanar probe
// and the prop portrait tool both build the prop catalogue in Node with no DOM to
// parse SVG with — see the note at the top of `src/scene/standees.js`. Points are
// in the source's own y-down SVG space.

// NOTE (fork): the original Atlassian Rovo artwork was removed from this file.
// It was a trademark excluded from the Apache-2.0 grant (see NOTICE), and its
// permission does not travel with a copy of this repository. Nothing imports this
// module any more — the standee and the picker tile now use neutral in-house
// shapes — so this export is kept only as a harmless neutral placeholder: a plain
// hexagon, original to this project, covered by LICENSE.
/** @type {Array<{color: string, points: number[][]}>} */
export const ROVO_SHAPES = [
  { color: '#9bb0c4', points: [[240, 60], [380, 160], [380, 340], [240, 440], [100, 340], [100, 160]] },
];
