"use client";

import { useCallback, useState } from "react";
import Chapter from "../../components/Chapter";
import ChapterIndicator from "../../components/ChapterIndicator";
import Credits from "../../components/Credits";
import Finale from "../../components/Finale";
import Subtitle from "../../components/Subtitle";
import { filmData } from "../../data/film";

export default function FilmPage() {
  const firstSubtitle = filmData.chapters[0]?.shots[0]?.subtitle ?? "";
  const firstChapter = filmData.chapters[0]?.label ?? "";

  const [subtitle, setSubtitle] = useState(firstSubtitle);
  const [chapterLabel, setChapterLabel] = useState(firstChapter);

  const handleEnter = useCallback((nextSubtitle: string, nextChapter: string) => {
    setSubtitle(nextSubtitle);
    setChapterLabel(nextChapter);
  }, []);

  return (
    <main className="bg-ink text-paper">
      <Subtitle text={subtitle} />
      <ChapterIndicator label={chapterLabel} />

      <div className="relative">
        {filmData.chapters.map((chapter) => (
          <Chapter key={chapter.id} chapter={chapter} onEnter={handleEnter} />
        ))}

        <Finale
          subtitle={filmData.finale.subtitle}
          text={filmData.finale.text}
          letterTitle={filmData.finale.letterTitle}
          letterBody={filmData.finale.letterBody}
          letterSign={filmData.finale.letterSign}
          chapterLabel={filmData.chapters[filmData.chapters.length - 1]?.label ?? "Final"}
          onEnter={handleEnter}
        />

        <Credits items={filmData.credits} onEnter={handleEnter} />
      </div>
    </main>
  );
}
