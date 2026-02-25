export type ShotType = "image" | "blank";

export type Shot = {
  id: string;
  type: ShotType;
  image?: string;
  subtitle: string;
  text?: string;
};

export type Chapter = {
  id: string;
  label: string;
  shots: Shot[];
};

export const filmData: {
  chapters: Chapter[];
  credits: string[];
  finale: {
    subtitle: string;
    text: string;
    letterTitle: string;
    letterBody: string[];
    letterSign: string;
  };
} = {
  chapters: [
    {
      id: "chapter1",
      label: "Prologue - Tonight",
      shots: [
        {
          id: "c1s0",
          type: "blank",
          text: "Prologue - Tonight",
          subtitle: "Prologue - Tonight"
        },
        {
          id: "c1s1",
          type: "blank",
          text: "和喜欢的人",
          subtitle: "和喜欢的人"
        },
        {
          id: "c1s2",
          type: "image",
          image: "/images/tokyo1.jpg",
          subtitle: "窗外是东京塔。"
        },
        {
          id: "c1s3",
          type: "blank",
          text: "在东京塔下散步",
          subtitle: "在东京塔下散步"
        }
      ]
    },
    {
      id: "chapter2",
      label: "Chapter I - The Sea",
      shots: [
        {
          id: "c2s0",
          type: "blank",
          text: "Chapter I - The Sea",
          subtitle: "Chapter I - The Sea"
        },
        {
          id: "c2s1",
          type: "blank",
          text: "风会更直接。",
          subtitle: "风会更直接。"
        },
        {
          id: "c2s2",
          type: "image",
          image: "/images/kamakura1.jpg",
          subtitle: "明天会去看海。"
        },
        {
          id: "c2s3",
          type: "image",
          image: "/images/kamakura2.jpg",
          subtitle: "电车会从身后过。"
        },
        {
          id: "c2s4",
          type: "image",
          image: "/images/kamakura3.jpg",
          subtitle: "我们会慢慢走。"
        }
      ]
    },
    {
      id: "chapter3",
      label: "Chapter II - The Mountain",
      shots: [
        {
          id: "c3s0",
          type: "blank",
          text: "Chapter II - The Mountain",
          subtitle: "Chapter II - The Mountain"
        },
        {
          id: "c3s1",
          type: "blank",
          text: "山不需要解释。",
          subtitle: "山不需要解释。"
        },
        {
          id: "c3s2",
          type: "image",
          image: "/images/fuji1.jpg",
          subtitle: "湖面会很安静。"
        },
        {
          id: "c3s3",
          type: "blank",
          text: "我们也是。",
          subtitle: "我们也是。"
        }
      ]
    },
    {
      id: "chapter4",
      label: "Chapter III - The Edge",
      shots: [
        {
          id: "c4s0",
          type: "blank",
          text: "Chapter III - The Edge",
          subtitle: "Chapter III - The Edge"
        },
        {
          id: "c4s1",
          type: "blank",
          text: "海会在下面翻滚。",
          subtitle: "海会在下面翻滚。"
        },
        {
          id: "c4s2",
          type: "image",
          image: "/images/ido1.jpg",
          subtitle: "风会更大。"
        },
        {
          id: "c4s3",
          type: "blank",
          text: "心也是。",
          subtitle: "心也是。"
        }
      ]
    },
    {
      id: "chapter5",
      label: "Final - Back to Tonight",
      shots: [
        {
          id: "c5s0",
          type: "blank",
          text: "Final - Back to Tonight",
          subtitle: "Final - Back to Tonight"
        },
        {
          id: "c5s1",
          type: "image",
          image: "/images/tower-1.svg",
          subtitle: "我们会回到今晚。"
        },
        {
          id: "c5s2",
          type: "image",
          image: "/images/tower-2.svg",
          subtitle: "一切还在明天。"
        }
      ]
    }
  ],
  credits: [
    "Director: You",
    "Starring: You & Her",
    "Location: Tokyo / Kamakura / Fuji / Izu",
    "Date: 2026.02.28"
  ],
  finale: {
    subtitle: "今晚会是起点。",
    text: "生日快乐",
    letterTitle: "",
    letterBody: [
      "不要因为怀有希望",
      "而感到悲伤",
      "陪你变成",
      "更好的自己",
      "我 爱你"
    ],
    letterSign: "2026.2.28\nTokyo 春"
  }
};
