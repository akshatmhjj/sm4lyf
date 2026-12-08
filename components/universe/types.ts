import type { Release } from "@/content/catalog";

export type UTrack = {
  n: number | null;
  title: string;
  artists: string;
  durationMs: number | null;
  preview: string | null;
  youtube: string | null;
  /** Slug of the song page, /music/[song]. */
  song: string | null;
};

/** The slice of a release the map needs on the client. */
export type UNode = {
  slug: string;
  title: string;
  kind: Release["kind"];
  credit: Release["credit"];
  artists: string;
  date: string;
  dateLabel: string;
  datePrecision: Release["datePrecision"];
  verified: boolean;
  artwork: string | null;
  trackCount: number;
  spotifyAlbumId: string | null;
  appleId: number | null;
  youtube: string | null;
  project: string | null;
  label: string | null;
  note: string | null;
  sources: { label: string; url: string }[];
  tracks: UTrack[];
};
