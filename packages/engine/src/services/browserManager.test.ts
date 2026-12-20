import { describe, expect, it } from "bun:test";
import { isHeadlessShellBinary } from "./browserManager.js";

describe("isHeadlessShellBinary", () => {
  it("accepts chrome-headless-shell binaries", () => {
    expect(
      isHeadlessShellBinary(
        "/root/.cache/puppeteer/chrome-headless-shell/linux-131/chrome-headless-shell-linux64/chrome-headless-shell",
      ),
    ).toBe(true);
    expect(isHeadlessShellBinary("C:\\chrome\\chrome-headless-shell.exe")).toBe(true);
    expect(isHeadlessShellBinary("/opt/chromium/headless_shell")).toBe(true);
  });

  it("rejects regular Chrome and Chromium binaries", () => {
    expect(isHeadlessShellBinary("/usr/bin/chromium")).toBe(false);
    expect(isHeadlessShellBinary("/opt/pw-browsers/chromium-1200/chrome-linux/chrome")).toBe(false);
    expect(isHeadlessShellBinary("/usr/bin/google-chrome-stable")).toBe(false);
  });
});
