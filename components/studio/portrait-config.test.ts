import { describe, expect, it } from "vitest";
import {
  booEmojiForPoke,
  chatForPoke,
  isVanishPoke,
  VANISH_EVERY_N_POKES,
} from "./portrait-config";

describe("photo vanish (every 5th poke)", () => {
  it("vanishes only on every 5th poke", () => {
    const vanishes = Array.from({ length: 20 }, (_, i) => i + 1).filter(isVanishPoke);
    expect(vanishes).toEqual([5, 10, 15, 20]);
    expect(VANISH_EVERY_N_POKES).toBe(5);
  });

  it("rotates the boo stand-in: ghost → cat → dog → person, then cycles", () => {
    expect(booEmojiForPoke(5)).toBe("👻");
    expect(booEmojiForPoke(10)).toBe("🐱");
    expect(booEmojiForPoke(15)).toBe("🐶");
    expect(booEmojiForPoke(20)).toBe("🙋");
    expect(booEmojiForPoke(25)).toBe("👻");
  });
});

describe("chatForPoke", () => {
  it("says something different on each of the first 20 pokes", () => {
    const chats = Array.from({ length: 20 }, (_, i) => chatForPoke(i + 1));
    expect(new Set(chats).size).toBe(20);
  });

  it("opens by calling out the poke, then escalates to the vanish", () => {
    expect(chatForPoke(1)).toContain("poke me");
    expect(chatForPoke(2)).toContain("poke received");
    expect(chatForPoke(3)).toContain("attention");
    expect(chatForPoke(4)).toContain("vanish");
    expect(chatForPoke(5)).toContain("BOO!");
    expect(chatForPoke(5)).toContain("👻");
  });

  it("greets the return after a vanish, then resumes the script", () => {
    expect(chatForPoke(6)).not.toBe(chatForPoke(1));
    expect(chatForPoke(10)).toContain("🐱");
    expect(chatForPoke(15)).toContain("🐶");
    expect(chatForPoke(20)).toContain("🙋");
  });
});
