import { describe, expect, it } from "vitest";
import { featureSongs, hostOf, hosts } from "./features";

describe("features", () => {
  it("names the artist whose song it is", () => {
    expect(hostOf("Dee MC feat. Yungsta & Seedhe Maut")).toBe("Dee MC");
    expect(hostOf("Pataka Boys (PAV4N, Sonnyjim, Kartik) feat. Seedhe Maut")).toBe("Pataka Boys");
    expect(hostOf("KR$NA, Seedhe Maut & Umair")).toBe("KR$NA");
    expect(hostOf("Hurricane, DL91 Era & Calm")).toBe("Hurricane");
  });

  it("puts every feature under exactly one artist, never under the duo themselves", () => {
    expect(hosts.reduce((n, h) => n + h.songs.length, 0)).toBe(featureSongs.length);
    expect(hosts.map((h) => h.name.toLowerCase())).not.toContain("seedhe maut");
  });
});
