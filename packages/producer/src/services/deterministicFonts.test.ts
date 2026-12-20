import { describe, expect, it } from "bun:test";
import { parseGoogleFontsCss } from "./deterministicFonts.js";

// Trimmed shape of a real css2 API response: one face split into three subsets.
const ANTON_CSS = `
/* vietnamese */
@font-face {
  font-family: 'Anton';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/anton/v1/vi.woff2) format('woff2');
  unicode-range: U+0102-0103, U+0110-0111;
}
/* latin-ext */
@font-face {
  font-family: 'Anton';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/anton/v1/ext.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5;
}
/* latin */
@font-face {
  font-family: 'Anton';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/anton/v1/latin.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131;
}
`;

describe("parseGoogleFontsCss", () => {
  it("keeps every unicode subset of a face distinct", () => {
    const faces = parseGoogleFontsCss(ANTON_CSS);
    expect(faces.map((f) => f.subset)).toEqual(["vietnamese", "latin-ext", "latin"]);
    expect(new Set(faces.map((f) => f.url)).size).toBe(3);
  });

  it("captures weight, style, url and unicode-range", () => {
    const latin = parseGoogleFontsCss(ANTON_CSS).find((f) => f.subset === "latin");
    expect(latin).toEqual({
      weight: "400",
      style: "normal",
      url: "https://fonts.gstatic.com/s/anton/v1/latin.woff2",
      subset: "latin",
      unicodeRange: "U+0000-00FF, U+0131",
    });
  });

  it("falls back to an indexed subset name when no comment precedes a block", () => {
    const faces = parseGoogleFontsCss(
      "@font-face { font-style: italic; font-weight: 700; src: url(a.woff2) format('woff2'); }",
    );
    expect(faces).toEqual([
      {
        weight: "700",
        style: "italic",
        url: "a.woff2",
        subset: "subset0",
        unicodeRange: undefined,
      },
    ]);
  });
});
