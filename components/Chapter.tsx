"use client";

import type { Chapter as ChapterType } from "../data/film";
import Shot from "./Shot";

type ChapterProps = {
  chapter: ChapterType;
  onEnter: (subtitle: string, chapterLabel: string) => void;
};

export default function Chapter({ chapter, onEnter }: ChapterProps) {
  return (
    <div id={chapter.id} className="w-full">
      {chapter.shots.map((shot) => (
        <Shot
          key={shot.id}
          shot={shot}
          chapterLabel={chapter.label}
          onEnter={onEnter}
        />
      ))}
    </div>
  );
}
