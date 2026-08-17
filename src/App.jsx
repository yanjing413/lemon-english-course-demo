import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  BagSimple,
  BookOpenText,
  CaretDown,
  CaretRight,
  CheckCircle,
  HandSwipeLeft,
  HandPalm,
  HandTap,
  House,
  LockSimple,
  Play,
  SpeakerHigh,
  Star,
  Train,
} from "@phosphor-icons/react";
import rawAudioManifest from "./generated-audio-manifest.json";

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
const audioManifest = Object.fromEntries(
  Object.entries(rawAudioManifest).map(([label, path]) => [label, assetUrl(path)]),
);

const avatar = {
  Alex: assetUrl("/assets/lemon/alex-avatar.png"),
  Mia: assetUrl("/assets/lemon/mia-avatar.png"),
  Director: assetUrl("/assets/lemon/director-avatar.png"),
  "Old Man": assetUrl("/assets/lemon/old-man-avatar.png"),
};

// Every entry is one fixed-size subtitle page. Long speaker turns are split at
// natural sentence or clause boundaries so the bottom bar never changes size.
const scenes = [
  {
    background: assetUrl("/assets/lemon/scene-1-community-center.png"),
    alt: "Alex and Mia outside the community activity center",
    lines: [
      { speaker: "Mia", text: "Alex! You are here! I have been waiting for ten minutes." },
      { speaker: "Mia", text: "Do you know what this meeting is about?" },
      { speaker: "Alex", text: "Yes! Our community is going to hold an International Culture Festival." },
      { speaker: "Alex", text: "We are student representatives now!" },
      { speaker: "Mia", text: "That is so exciting!" },
      { speaker: "Mia", text: "I have never been to a community meeting before." },
      { speaker: "Mia", text: "Are you nervous?" },
      { speaker: "Alex", text: "A little bit. But I think it will be interesting." },
    ],
  },
  {
    background: assetUrl("/assets/lemon/scene-2-meeting-room.png"),
    alt: "The director welcomes residents to the community meeting",
    lines: [
      { speaker: "Director", text: "Good morning, everyone! Welcome to our monthly community meeting." },
      { speaker: "Director", text: "Today we are going to discuss the International Culture Festival." },
      { speaker: "Alex", text: "Look at all these people! Some of them are from different countries." },
      { speaker: "Mia", text: "Yes! I can see people from many cultures here." },
      { speaker: "Mia", text: "That is what makes our community special." },
    ],
  },
  {
    background: assetUrl("/assets/lemon/scene-3-purpose.png"),
    alt: "The director explains the purpose of the culture festival",
    lines: [
      { speaker: "Director", text: "Our community has grown a lot in recent years." },
      { speaker: "Director", text: "People from many different cultures live here now." },
      { speaker: "Director", text: "We all respect each other's traditions and customs." },
      { speaker: "Alex", text: "From my perspective, this is wonderful!" },
      { speaker: "Alex", text: "When people understand different cultures, they become better neighbors." },
      { speaker: "Mia", text: "I agree with Alex." },
      { speaker: "Mia", text: "As far as I am concerned, learning about other cultures makes our community stronger." },
      { speaker: "Director", text: "Excellent points! That is exactly why we are having this festival." },
    ],
  },
  {
    background: assetUrl("/assets/lemon/scene-4-history.png"),
    alt: "An elderly resident shares an old photograph of the community",
    lines: [
      { speaker: "Old Man", text: "I have lived in this community for thirty years." },
      { speaker: "Old Man", text: "When I first moved here, there were only a few families." },
      { speaker: "Old Man", text: "Most people shared the same culture and customs." },
      { speaker: "Alex", text: "Really? How has it changed?" },
      { speaker: "Old Man", text: "It has changed a lot!" },
      { speaker: "Old Man", text: "Now we have over a thousand families from all over the world." },
      { speaker: "Old Man", text: "Every year, we celebrate Chinese New Year, Thanksgiving, Diwali, and many other festivals together." },
      { speaker: "Mia", text: "That sounds amazing!" },
      { speaker: "Mia", text: "A society that embraces different cultures is a rich society." },
    ],
  },
  {
    background: assetUrl("/assets/lemon/scene-5-before-volunteer.png"),
    alt: "The director asks for volunteers at the community meeting",
    lines: [
      { speaker: "Director", text: "We need volunteers to help organize the festival." },
      { speaker: "Director", text: "Who would like to contribute?" },
      { speaker: "Alex", text: "I would like to help! I can teach people about Western culture." },
      { speaker: "Mia", text: "Count me in too! I want to share our family traditions with everyone." },
      { speaker: "Director", text: "Great! From my perspective, the younger generation will bring fresh ideas to our festival." },
      { speaker: "Director", text: "As far as I am concerned, this is how communities grow stronger —" },
      { speaker: "Director", text: "when everyone takes part in." },
      { speaker: "Alex", text: "I am ready to start!" },
      { speaker: "Mia", text: "Me too! This is going to be the best festival ever!" },
    ],
  },
];

const sightWordTokens = {
  community: "community",
  culture: "culture",
  traditions: "tradition",
  customs: "custom",
  society: "society",
};

const sightWordList = ["community", "culture", "tradition", "custom", "society"];
const finalPlanOrder = ["Family traditions", "Western culture"];

const countries = [
  { name: "China", image: assetUrl("/assets/lemon/flag-china.png"), answer: "Chinese New Year" },
  { name: "USA", image: assetUrl("/assets/lemon/flag-usa.png"), answer: "Thanksgiving" },
  { name: "India", image: assetUrl("/assets/lemon/flag-india.png"), answer: "Diwali" },
];

const festivals = [
  { name: "Diwali", image: assetUrl("/assets/lemon/diwali.png") },
  { name: "Chinese New Year", image: assetUrl("/assets/lemon/chinese-new-year.png") },
  { name: "Thanksgiving", image: assetUrl("/assets/lemon/thanksgiving.png") },
];

const choiceActivities = {
  2: {
    question: "What makes communities stronger?",
    options: [
      { label: "Different cultures", image: assetUrl("/assets/lemon/scene-3-purpose.png"), correct: true },
      { label: "More buildings", image: assetUrl("/assets/lemon/choice-city-buildings.png") },
      { label: "Fewer people", image: assetUrl("/assets/lemon/choice-fewer-people.png") },
    ],
    correct: "Yes! Different cultures make communities stronger.",
    wrong: "Look at the people again.",
  },
  3: {
    question: "Which picture shows the community now?",
    options: [
      { label: "Picture one", image: assetUrl("/assets/lemon/choice-past-community.png") },
      { label: "Picture two", image: assetUrl("/assets/lemon/scene-5-volunteers.png"), correct: true },
      { label: "Picture three", image: assetUrl("/assets/lemon/choice-city-buildings.png") },
    ],
    correct: "Correct! This is the community now.",
    wrong: "Listen again. Which picture shows now?",
  },
};

const levelSixUnits = [
  { number: 1, title: "Global Society", zh: "全球社会", open: true },
  { number: 2, title: "Science Frontier", zh: "科学前沿" },
  { number: 3, title: "Green Planet", zh: "绿色星球" },
  { number: 4, title: "Art World", zh: "艺术殿堂" },
  { number: 5, title: "Campus Life", zh: "校园生活" },
  { number: 6, title: "Health First", zh: "健康第一" },
  { number: 7, title: "Career Path", zh: "职业之路" },
  { number: 8, title: "Connections", zh: "人际纽带" },
  { number: 9, title: "What If", zh: "假设世界" },
  { number: 10, title: "Language Power", zh: "语言力量" },
  { number: 11, title: "Express Yourself", zh: "表达之道" },
  { number: 12, title: "KET Challenge", zh: "KET挑战" },
];

const unitOneLessons = [
  { number: 1, title: "The Big Meeting", zh: "重要会议", open: true },
  { number: 2, title: "Planning Together", zh: "一起规划" },
  { number: 3, title: "The Time Travel Wall", zh: "时间墙" },
  { number: 4, title: "The Festival Day", zh: "文化节" },
  { number: 5, title: "Our Future Community", zh: "我们未来的社区" },
];

const lessonOneModules = [
  {
    number: 1,
    title: "Interactive Story",
    image: assetUrl("/assets/lemon/scene-1-community-center.png"),
    ready: true,
    intro: "周六早晨，Alex 和 Mia 作为学生代表走进一场特别的社区会议。来自不同文化的人们为什么聚在一起？他们又会为国际文化节做出什么决定？一起去会议现场看看吧！",
    goals: ["听懂社区会议中的主要信息", "认识不同文化与传统", "在互动中完成故事任务"],
    focus: ["society", "community", "culture", "tradition", "custom"],
    use: "用英语介绍社区文化，并表达你对文化差异的看法。",
  },
  {
    number: 2,
    title: "Vocabulary",
    image: assetUrl("/assets/lemon/chinese-new-year.png"),
    intro: "从一个小社区到整个社会，这五个词会帮助你说清楚人们如何一起生活、分享文化，并保留自己的传统与习俗。",
    goals: ["掌握 5 个社会主题核心词", "区分 culture、tradition 与 custom", "在真实语境中听懂并使用词汇"],
    focus: ["society 社会", "community 社区", "culture 文化", "tradition 传统", "custom 习俗"],
    use: "描述社区、节日和不同国家的文化生活。",
  },
  {
    number: 3,
    title: "Sentence Patterns",
    image: assetUrl("/assets/lemon/scene-3-purpose.png"),
    intro: "只说 I think 还不够！这一关会教你像小小演讲家一样，更清楚、更正式地说出自己的观点。",
    goals: ["学会两种正式观点表达", "根据话题选择合适句型", "用完整句子说明自己的看法"],
    focus: ["From my perspective…", "As far as I am concerned…"],
    use: "在讨论、演讲或写作中有条理地表达个人观点。",
  },
  {
    number: 4,
    title: "Grammar",
    image: assetUrl("/assets/lemon/choice-past-community.png"),
    intro: "社区过去是什么样、现在发生什么、未来又会怎样？用正确的时态，才能把时间线讲清楚。",
    goals: ["复习一般现在时", "复习一般过去时", "用一般将来时谈计划"],
    focus: ["一般现在时：描述事实", "一般过去时：讲述变化", "一般将来时：讨论计划"],
    use: "描述社区现状、过去变化和未来的文化节计划。",
  },
  {
    number: 5,
    title: "Final Challenge",
    image: assetUrl("/assets/lemon/scene-5-volunteers.png"),
    intro: "故事、词汇、句型和语法都准备好了！接受最终任务，帮助 Alex 和 Mia 完成国际文化节计划。",
    goals: ["综合运用本课核心词汇", "用观点句型完成表达", "根据时间选择正确时态"],
    focus: ["Vocabulary", "Speaking", "Grammar"],
    use: "完成听、说、读与互动结合的综合闯关。",
  },
];

function JourneyHeader({ eyebrow, title, onBack }) {
  return (
    <header className="journey-header">
      <div className="journey-heading">
        {onBack && <button className="journey-back" type="button" aria-label="Go back" onClick={onBack}><ArrowLeft weight="bold" /></button>}
        <div><span>{eyebrow}</span><h1>{title}</h1></div>
      </div>
      <div className="journey-progress"><Train weight="fill" /><b>Level 6</b><span>12 Units · 60 Lessons</span></div>
    </header>
  );
}

function CourseJourney({ screen, selectedModule, moduleStars, onOpenUnit, onOpenLesson, onOpenModule, onOpenStory, onBack, onResumeCourse }) {
  const unitTrackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  function startDrag(event) {
    const track = unitTrackRef.current;
    if (!track) return;
    dragRef.current = { active: true, startX: event.clientX, startLeft: track.scrollLeft, moved: false };
    track.classList.add("dragging");
  }

  function moveDrag(event) {
    const track = unitTrackRef.current;
    if (!track || !dragRef.current.active) return;
    const distance = event.clientX - dragRef.current.startX;
    if (Math.abs(distance) > 6 && !dragRef.current.moved) {
      dragRef.current.moved = true;
      track.setPointerCapture?.(event.pointerId);
    }
    track.scrollLeft = dragRef.current.startLeft - distance;
  }

  function stopDrag(event) {
    const track = unitTrackRef.current;
    if (!track) return;
    dragRef.current.active = false;
    if (track.hasPointerCapture?.(event.pointerId)) track.releasePointerCapture?.(event.pointerId);
    track.classList.remove("dragging");
  }

  if (screen === "home") {
    return (
      <main className="journey-page course-home">
        <section className="journey-shell">
          <JourneyHeader eyebrow="MY COURSES" title="Lemon English" />
          <div className="journey-scene home-scene">
            <div className="home-course-card">
              <img src={assetUrl("/assets/lemon/scene-1-community-center.png")} alt="The Big Meeting lesson" />
              <div><span>LEVEL 6</span><h2>Railway Adventure</h2><p>12 Units · 60 Lessons</p></div>
              <button type="button" onClick={onResumeCourse}>Continue <CaretRight weight="bold" /></button>
            </div>
          </div>
          <footer className="journey-footer"><BookOpenText weight="fill" /><div><b>Your course is saved</b><span>Continue whenever you are ready.</span></div></footer>
        </section>
      </main>
    );
  }

  if (screen === "units") {
    return (
      <main className="journey-page unit-journey">
        <section className="journey-shell">
          <JourneyHeader eyebrow="COURSE JOURNEY" title="Railway Adventure" onBack={onBack} />
          <div className="journey-scene">
            <div className="journey-copy"><span>Choose a Unit</span><h2>Where will we go today?</h2></div>
            <div className="unit-track-shell">
              <div
                className="unit-track"
                ref={unitTrackRef}
                onPointerDown={startDrag}
                onPointerMove={moveDrag}
                onPointerUp={stopDrag}
                onPointerCancel={stopDrag}
                onWheel={(event) => { if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) event.currentTarget.scrollLeft += event.deltaY; }}
              >
                {levelSixUnits.map((unit) => (
                  <button
                    className={`unit-card ${unit.open ? "open" : "locked"}`}
                    type="button"
                    key={unit.number}
                    aria-disabled={!unit.open}
                    onClick={() => { if (!dragRef.current.moved && unit.open) onOpenUnit(); }}
                    onKeyDown={(event) => { if (unit.open && (event.key === "Enter" || event.key === " ")) onOpenUnit(); }}
                  >
                    <span className="unit-number">{unit.number}</span>
                    <span className="unit-label">Unit {unit.number}</span>
                    <strong>{unit.title}</strong>
                    <small>{unit.zh}</small>
                    {unit.open ? <span className="unit-action">Start <CaretRight weight="bold" /></span> : <LockSimple className="unit-lock" weight="fill" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="drag-hint"><HandSwipeLeft weight="bold" /> Drag to explore Units 5–12</div>
          </div>
          <footer className="journey-footer"><BookOpenText weight="fill" /><div><b>Level 6 Course Map</b><span>Start with Unit 1 · Global Society</span></div></footer>
        </section>
      </main>
    );
  }

  if (screen === "lessons") {
    return (
      <main className="journey-page lesson-journey">
        <section className="journey-shell">
          <JourneyHeader eyebrow="UNIT 1" title="Global Society · 全球社会" onBack={onBack} />
          <div className="journey-scene lesson-scene">
            <div className="journey-copy compact"><span>5 LESSONS</span><h2>Choose a Lesson</h2></div>
            <div className="lesson-line" aria-hidden="true" />
            <div className="lesson-grid">
              {unitOneLessons.map((lesson) => (
                <button
                  className={`lesson-node ${lesson.open ? "open" : "locked"}`}
                  type="button"
                  key={lesson.number}
                  aria-disabled={!lesson.open}
                  onClick={() => lesson.open && onOpenLesson()}
                >
                  <span className="lesson-number">{lesson.number}</span>
                  <span className="lesson-kicker">Lesson {lesson.number}</span>
                  <strong>{lesson.title}</strong>
                  <small>{lesson.zh}</small>
                  {!lesson.open && <LockSimple className="lesson-lock" weight="fill" />}
                </button>
              ))}
            </div>
          </div>
          <footer className="journey-footer lesson-footer"><img src={assetUrl("/assets/lemon/alex-avatar.png")} alt="Alex" /><div><b>Lesson 1 · The Big Meeting</b><span>重要会议 · Ready to start</span></div><button type="button" onClick={onOpenLesson}>Open Lesson <CaretRight weight="bold" /></button></footer>
        </section>
      </main>
    );
  }

  if (screen === "goal") {
    const module = selectedModule ?? lessonOneModules[0];
    const score = moduleStars[module.number] ?? 0;
    return (
      <main className="journey-page goal-journey">
        <section className="journey-shell">
          <JourneyHeader eyebrow={`LESSON 1 · ACTIVITY ${module.number}`} title={`${module.title} · Learning Goal`} onBack={onBack} />
          <div className="journey-scene goal-scene">
            <article className="goal-card">
              <div className="goal-visual">
                <img src={module.image} alt={`${module.title} preview`} />
                <div className="goal-visual-caption"><span>THE BIG MEETING</span><b>{module.title}</b></div>
              </div>
              <div className={`goal-content ${[1, 5].includes(module.number) ? "concise" : ""}`}>
                <span className="goal-kicker">YOUR GOAL · 本节目标</span>
                <h2>{module.title}</h2>
                <p className="goal-intro">{module.intro}</p>
                {[2, 3, 4].includes(module.number) && (
                  <>
                    <section className="goal-focus-list"><h3>重点内容</h3><div>{module.focus.map((item) => <span key={item}>{item}</span>)}</div></section>
                    <div className="goal-use"><BookOpenText weight="fill" /><p><b>本节小结：</b>{module.use}</p></div>
                  </>
                )}
              </div>
            </article>
          </div>
          <footer className="journey-footer goal-footer">
            <div><b>Activity {module.number} · {module.title}</b><span>综合评分</span></div>
            <span className="goal-rating" aria-label={`${score} of 3 stars`}>{[1, 2, 3].map((star) => <Star className={star <= score ? "earned" : ""} weight={star <= score ? "fill" : "regular"} key={star} />)}</span>
            <button type="button" disabled={!module.ready} onClick={module.ready ? onOpenStory : undefined}>{module.ready ? "Start Activity" : "Activity Preview"}<CaretRight weight="bold" /></button>
          </footer>
        </section>
      </main>
    );
  }

  return (
    <main className="journey-page module-journey">
      <section className="journey-shell">
        <JourneyHeader eyebrow="UNIT 1 · LESSON 1" title="The Big Meeting · 重要会议" onBack={onBack} />
        <div className="journey-scene module-scene">
          <div className="journey-copy compact"><span>LESSON ROUTE</span><h2>Choose a learning activity</h2></div>
          <div className="module-track">
            {lessonOneModules.map((module) => (
              <button
                className="module-car open"
                type="button"
                key={module.number}
                onClick={() => onOpenModule(module)}
              >
                <span className="module-number">{module.number}</span>
                <strong>{module.title}</strong>
                <span className="module-image-slot"><img src={module.image} alt="" /></span>
                <span className="module-stars" aria-label={`${moduleStars[module.number] ?? 0} of 3 stars`}>{[1, 2, 3].map((star) => <Star className={star <= (moduleStars[module.number] ?? 0) ? "earned" : ""} weight={star <= (moduleStars[module.number] ?? 0) ? "fill" : "regular"} key={star} />)}</span>
              </button>
            ))}
          </div>
        </div>
        <footer className="journey-footer module-footer"><div><b>Choose an activity</b><span>View the goal before every challenge</span></div><button type="button" onClick={() => onOpenModule(lessonOneModules[0])}>View Story Goal <CaretRight weight="bold" /></button></footer>
      </section>
    </main>
  );
}

function cleanToken(word) {
  return word.toLowerCase().replace(/[^a-z']/g, "");
}

function getUncollectedSightTargets(lineWords, collected) {
  const seen = new Set(collected);
  return lineWords.reduce((targets, word, wordIndex) => {
    const key = sightWordTokens[cleanToken(word)];
    if (key && !seen.has(key)) {
      targets.push({ key, wordIndex });
      seen.add(key);
    }
    return targets;
  }, []);
}

let promptAudio = null;

function speakLabel(label, speed = 0.9) {
  promptAudio?.pause();
  const normalized = label.toLowerCase().replace(/[.!?]+$/g, "");
  const source = audioManifest[label]
    || audioManifest[normalized]
    || audioManifest[normalized.replace(/s$/, "")];
  if (!source) return;
  promptAudio = new Audio(source);
  promptAudio.playbackRate = speed;
  promptAudio.play().catch(() => {});
}

export function App() {
  const [courseScreen, setCourseScreen] = useState("units");
  const [selectedModule, setSelectedModule] = useState(lessonOneModules[0]);
  const [moduleStars, setModuleStars] = useState({});
  const shellRef = useRef(null);
  const storyStageRef = useRef(null);
  const bagRef = useRef(null);
  const lineAudioRef = useRef(null);
  const festivalDragRef = useRef(null);
  const doorHoldFrameRef = useRef(null);
  const doorHoldStartRef = useRef(0);
  const raiseHoldFrameRef = useRef(null);
  const raiseHoldStartRef = useRef(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [singleReplay, setSingleReplay] = useState(false);
  const [sceneComplete, setSceneComplete] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [collectedSightWords, setCollectedSightWords] = useState([]);
  const [waitingSightWord, setWaitingSightWord] = useState(null);
  const [collectingSightWord, setCollectingSightWord] = useState(null);
  const [flyingWord, setFlyingWord] = useState(null);
  const [bagBump, setBagBump] = useState(false);
  const [sightWordsOpen, setSightWordsOpen] = useState(false);
  const [promptPulse, setPromptPulse] = useState(0);
  const [festivalOpen, setFestivalOpen] = useState(false);
  const [festivalMatches, setFestivalMatches] = useState({});
  const [draggingTradition, setDraggingTradition] = useState(null);
  const [dragOverCountry, setDragOverCountry] = useState(null);
  const [choiceOpen, setChoiceOpen] = useState(null);
  const [choiceFeedback, setChoiceFeedback] = useState("");
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [peopleMatches, setPeopleMatches] = useState({});
  const [activityFeedback, setActivityFeedback] = useState("");
  const [completedActivities, setCompletedActivities] = useState([]);
  const [raiseHandPrompt, setRaiseHandPrompt] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [storyFinished, setStoryFinished] = useState(false);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [lessonRating, setLessonRating] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [transitionOrigin, setTransitionOrigin] = useState({ x: 50, y: 50 });
  const [doorHoldProgress, setDoorHoldProgress] = useState(0);
  const [raiseHoldProgress, setRaiseHoldProgress] = useState(0);

  const scene = scenes[sceneIndex];
  const current = scene.lines[lineIndex];
  const words = useMemo(() => current.text.split(" "), [current.text]);
  const anyActivityOpen = festivalOpen || choiceOpen !== null || peopleOpen;
  const sceneBackground = sceneIndex === 4 && handRaised
    ? assetUrl("/assets/lemon/scene-5-volunteers.png")
    : scene.background;

  useEffect(() => {
    const audio = lineAudioRef.current;
    if (!audio) return undefined;
    audio.pause();
    audio.currentTime = 0;
    audio.playbackRate = speed;
    setWordIndex(0);
    if (playing && !anyActivityOpen && !sceneComplete && !transitioning) {
      audio.play().catch(() => setPlaying(false));
    }
    return () => audio.pause();
  }, [lineIndex, sceneIndex]);

  useEffect(() => {
    const audio = lineAudioRef.current;
    if (!audio) return;
    audio.playbackRate = speed;
    const blocked = anyActivityOpen || sceneComplete || collectingSightWord || waitingSightWord || raiseHandPrompt || transitioning;
    if (playing && !blocked) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [anyActivityOpen, collectingSightWord, playing, raiseHandPrompt, sceneComplete, speed, transitioning, waitingSightWord]);

  useEffect(() => {
    if (!sceneComplete || completedActivities.includes(sceneIndex)) return undefined;
    const timer = window.setTimeout(() => {
      if (sceneIndex === 1) {
        setFestivalMatches({});
        setDraggingTradition(null);
        setFestivalOpen(true);
        setActivityFeedback("");
        speakLabel("Match each tradition with the country.");
      }
      if (sceneIndex === 2 || sceneIndex === 3) {
        setChoiceFeedback("");
        setChoiceOpen(sceneIndex);
        speakLabel(choiceActivities[sceneIndex].question);
      }
      if (sceneIndex === 4) {
        setPeopleMatches({});
        setPeopleOpen(true);
        setActivityFeedback("");
        speakLabel("Match each person with the plan.");
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [completedActivities, sceneComplete, sceneIndex]);

  useEffect(() => {
    if (choiceOpen === null) return undefined;
    const timers = choiceActivities[choiceOpen].options.map((option, index) => window.setTimeout(() => speakLabel(option.label), 900 + index * 850));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [choiceOpen]);

  useEffect(() => {
    if (Object.keys(peopleMatches).length !== 2) return undefined;
    setActivityFeedback("Great job!");
    const timer = window.setTimeout(() => {
      const rating = mistakeCount === 0 ? 3 : 2;
      setCompletedActivities((value) => [...value, 4]);
      setPeopleOpen(false);
      setLessonRating(rating);
      setStoryFinished(true);
      setModuleStars((value) => ({ ...value, 1: rating }));
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [mistakeCount, peopleMatches]);

  useEffect(() => {
    if (!draggingTradition) return undefined;
    const handleMove = (event) => {
      event.preventDefault();
      moveTraditionDrag(event);
    };
    const handleUp = (event) => finishTraditionDrag(event);
    window.addEventListener("pointermove", handleMove, { capture: true, passive: false });
    window.addEventListener("pointerup", handleUp, true);
    window.addEventListener("pointercancel", handleUp, true);
    return () => {
      window.removeEventListener("pointermove", handleMove, true);
      window.removeEventListener("pointerup", handleUp, true);
      window.removeEventListener("pointercancel", handleUp, true);
    };
  }, [draggingTradition?.name]);

  function handleLineTimeUpdate(event) {
    const audio = event.currentTarget;
    if (!Number.isFinite(audio.duration) || audio.duration <= 0 || waitingSightWord || collectingSightWord) return;
    const nextWord = Math.min(words.length - 1, Math.floor((audio.currentTime / audio.duration) * words.length));
    if (nextWord !== wordIndex) setWordIndex(nextWord);
  }

  function continueAfterCompletedLine() {
    if (singleReplay) {
      setPlaying(false);
      setSingleReplay(false);
      return;
    }
    if (sceneIndex === 4 && lineIndex === 1 && !handRaised) {
      setPlaying(false);
      setRaiseHandPrompt(true);
      window.setTimeout(() => speakLabel("Raise your hand."), 80);
      return;
    }
    if (lineIndex < scene.lines.length - 1) {
      setPlaying(false);
      setLineIndex((value) => value + 1);
      window.setTimeout(() => setPlaying(true), 90);
      return;
    }
    setPlaying(false);
    setSceneComplete(true);
  }

  function handleLineEnded() {
    setWordIndex(words.length - 1);
    if (waitingSightWord || collectingSightWord) return;
    const targets = getUncollectedSightTargets(words, collectedSightWords);
    if (targets.length) {
      setPlaying(false);
      setWaitingSightWord(targets[0]);
      window.setTimeout(() => speakLabel("Tap the word."), 90);
      return;
    }
    continueAfterCompletedLine();
  }

  function stopDoorHold() {
    if (doorHoldFrameRef.current) window.cancelAnimationFrame(doorHoldFrameRef.current);
    doorHoldFrameRef.current = null;
    setDoorHoldProgress(0);
  }

  function startDoorHold(event) {
    if (transitioning || doorHoldFrameRef.current) return;
    const origin = event?.currentTarget?.getBoundingClientRect();
    const clientX = origin ? origin.left + origin.width / 2 : undefined;
    const clientY = origin ? origin.top + origin.height / 2 : undefined;
    if (event?.pointerId !== undefined) event.currentTarget?.setPointerCapture?.(event.pointerId);
    speakLabel("Push the door.");
    doorHoldStartRef.current = performance.now();
    const update = (now) => {
      const progress = Math.min(1, (now - doorHoldStartRef.current) / 1500);
      setDoorHoldProgress(progress);
      if (progress >= 1) {
        doorHoldFrameRef.current = null;
        transitionToScene(1, clientX === undefined ? undefined : { clientX, clientY });
        return;
      }
      doorHoldFrameRef.current = window.requestAnimationFrame(update);
    };
    doorHoldFrameRef.current = window.requestAnimationFrame(update);
  }

  function stopRaiseHold() {
    if (raiseHoldFrameRef.current) window.cancelAnimationFrame(raiseHoldFrameRef.current);
    raiseHoldFrameRef.current = null;
    setRaiseHoldProgress(0);
  }

  function startRaiseHold(event) {
    if (raiseHoldFrameRef.current) return;
    if (event?.pointerId !== undefined) event.currentTarget?.setPointerCapture?.(event.pointerId);
    speakLabel("Raise your hand.");
    raiseHoldStartRef.current = performance.now();
    const update = (now) => {
      const progress = Math.min(1, (now - raiseHoldStartRef.current) / 1500);
      setRaiseHoldProgress(progress);
      if (progress >= 1) {
        raiseHoldFrameRef.current = null;
        raiseHand();
        return;
      }
      raiseHoldFrameRef.current = window.requestAnimationFrame(update);
    };
    raiseHoldFrameRef.current = window.requestAnimationFrame(update);
  }

  function goToScene(nextScene) {
    promptAudio?.pause();
    lineAudioRef.current?.pause();
    stopDoorHold();
    stopRaiseHold();
    setSceneIndex(nextScene);
    setLineIndex(0);
    setWordIndex(0);
    setSingleReplay(false);
    setSceneComplete(false);
    setWaitingSightWord(null);
    setCollectingSightWord(null);
    setRaiseHandPrompt(false);
    setHandRaised(false);
    setPlaying(true);
  }

  function transitionToScene(nextScene, event) {
    if (transitioning) return;
    if (event && storyStageRef.current) {
      const rect = storyStageRef.current.getBoundingClientRect();
      setTransitionOrigin({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
    } else {
      setTransitionOrigin({ x: 50, y: 50 });
    }
    setTransitioning(true);
    window.setTimeout(() => {
      goToScene(nextScene);
      window.setTimeout(() => setTransitioning(false), 120);
    }, 680);
  }

  function nudgeSightWord() {
    if (!waitingSightWord) return;
    setPromptPulse((value) => value + 1);
    speakLabel("Tap the word.");
  }

  function replayLine(index) {
    if (waitingSightWord || collectingSightWord || raiseHandPrompt) {
      if (waitingSightWord) nudgeSightWord();
      if (raiseHandPrompt) speakLabel("Raise your hand.");
      return;
    }
    setLineIndex(index);
    setWordIndex(0);
    setSingleReplay(true);
    setPlaying(true);
    setSceneComplete(false);
    if (lineAudioRef.current && index === lineIndex) {
      lineAudioRef.current.currentTime = 0;
      lineAudioRef.current.play().catch(() => setPlaying(false));
    }
  }

  function backToConversation() {
    promptAudio?.pause();
    lineAudioRef.current?.pause();
    setFestivalOpen(false);
    setChoiceOpen(null);
    setPeopleOpen(false);
    festivalDragRef.current = null;
    setDraggingTradition(null);
    setDragOverCountry(null);
    setSelectedPerson(null);
    setActivityFeedback("");
    setChoiceFeedback("");
    setLineIndex(0);
    setWordIndex(0);
    setSingleReplay(false);
    setSceneComplete(false);
    setPlaying(true);
    if (lineAudioRef.current && lineIndex === 0) {
      lineAudioRef.current.currentTime = 0;
      lineAudioRef.current.play().catch(() => setPlaying(false));
    }
  }

  function collectSightWord(event) {
    if (!waitingSightWord || !shellRef.current || !bagRef.current) return;
    const sightKey = waitingSightWord.key;
    const source = event.currentTarget.getBoundingClientRect();
    const target = bagRef.current.getBoundingClientRect();
    const shell = shellRef.current.getBoundingClientRect();
    const displayWord = words[waitingSightWord.wordIndex].replace(/[^a-zA-Z']/g, "");
    setCollectingSightWord(sightKey);
    setFlyingWord({
      word: displayWord,
      left: source.left - shell.left,
      top: source.top - shell.top,
      dx: target.left + target.width / 2 - source.left - source.width / 2,
      dy: target.top + target.height / 2 - source.top - source.height / 2,
    });
    setWaitingSightWord(null);
    speakLabel(displayWord);
    window.setTimeout(() => {
      const nextCollected = [...new Set([...collectedSightWords, sightKey])];
      const remainingTargets = getUncollectedSightTargets(words, nextCollected);
      setCollectedSightWords(nextCollected);
      setFlyingWord(null);
      setCollectingSightWord(null);
      setBagBump(true);
      window.setTimeout(() => setBagBump(false), 430);
      if (remainingTargets.length) {
        setWordIndex(remainingTargets[0].wordIndex);
        setWaitingSightWord(remainingTargets[0]);
        window.setTimeout(() => speakLabel("Tap the word."), 90);
        return;
      }
      setWordIndex(words.length - 1);
      window.setTimeout(continueAfterCompletedLine, 120);
    }, 720);
  }

  function togglePlayback() {
    if (waitingSightWord || collectingSightWord) return nudgeSightWord();
    if (raiseHandPrompt) return speakLabel("Raise your hand.");
    if (sceneComplete) return replayLine(0);
    setPlaying((value) => !value);
  }

  function startTraditionDrag(event, festival) {
    const rect = event.currentTarget.getBoundingClientRect();
    const drag = {
      name: festival.name,
      image: festival.image,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      startClientX: event.clientX,
      startClientY: event.clientY,
      distance: 0,
      source: event.currentTarget,
      pointerId: event.pointerId,
    };
    festivalDragRef.current = drag;
    setDraggingTradition(drag);
    setActivityFeedback("");
    event.currentTarget.setPointerCapture?.(event.pointerId);
    speakLabel(festival.name);
  }

  function moveTraditionDrag(event) {
    const drag = festivalDragRef.current;
    if (!drag) return;
    const next = {
      ...drag,
      left: event.clientX - drag.offsetX,
      top: event.clientY - drag.offsetY,
      distance: Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY),
    };
    festivalDragRef.current = next;
    setDraggingTradition(next);
    const target = next.distance >= 42 ? findCountryDrop(event.clientX, event.clientY, 8) : null;
    setDragOverCountry(target?.dataset.countryCard ?? null);
  }

  function placeTradition(countryName, traditionName) {
    setFestivalMatches((value) => {
      const next = Object.fromEntries(Object.entries(value).filter(([country, tradition]) => country !== countryName && tradition !== traditionName));
      next[countryName] = traditionName;
      return next;
    });
  }

  function findCountryDrop(clientX, clientY, padding = 0) {
    return [...document.querySelectorAll("[data-country-card]")]
      .map((element) => {
        const rect = element.getBoundingClientRect();
        const pointerInside = clientX >= rect.left - padding && clientX <= rect.right + padding && clientY >= rect.top - padding && clientY <= rect.bottom + padding;
        const distance = Math.hypot(clientX - (rect.left + rect.width / 2), clientY - (rect.top + rect.height / 2));
        return { element, pointerInside, distance };
      })
      .filter((item) => item.pointerInside)
      .sort((a, b) => a.distance - b.distance)[0]?.element;
  }

  function finishTraditionDrag(event) {
    const drag = festivalDragRef.current;
    if (!drag) return;
    const distance = Math.max(drag.distance ?? 0, Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY));
    const drop = distance >= 50 ? findCountryDrop(event.clientX, event.clientY, 12) : null;
    if (drop) placeTradition(drop.dataset.countryCard, drag.name);
    festivalDragRef.current = null;
    setDraggingTradition(null);
    setDragOverCountry(null);
    if (drag.source?.hasPointerCapture?.(drag.pointerId)) drag.source.releasePointerCapture?.(drag.pointerId);
  }

  function exitLesson() {
    promptAudio?.pause();
    lineAudioRef.current?.pause();
    festivalDragRef.current = null;
    setDraggingTradition(null);
    setDragOverCountry(null);
    setPlaying(false);
    setFestivalOpen(false);
    setChoiceOpen(null);
    setPeopleOpen(false);
    setSightWordsOpen(false);
    setWaitingSightWord(null);
    setCollectingSightWord(null);
    setStoryFinished(false);
    setCourseScreen("modules");
  }

  function checkFestivalMatches() {
    if (Object.keys(festivalMatches).length !== countries.length) {
      setActivityFeedback("Match all three first.");
      return;
    }
    const correct = countries.every((country) => festivalMatches[country.name] === country.answer);
    if (!correct) {
      setMistakeCount((value) => value + 1);
      setActivityFeedback("Try again.");
      speakLabel("Try again.");
      window.setTimeout(() => setFestivalMatches({}), 750);
      return;
    }
    setActivityFeedback("Great job!");
    speakLabel("Great job!");
    window.setTimeout(() => {
      setCompletedActivities((value) => [...value, 1]);
      setFestivalOpen(false);
      transitionToScene(2);
    }, 1050);
  }

  function selectChoice(option) {
    const activity = choiceActivities[choiceOpen];
    if (!option.correct) {
      setMistakeCount((value) => value + 1);
      setChoiceFeedback(activity.wrong);
      return speakLabel(activity.wrong);
    }
    setChoiceFeedback(activity.correct);
    speakLabel(activity.correct);
    const completedScene = choiceOpen;
    window.setTimeout(() => {
      setCompletedActivities((value) => [...value, completedScene]);
      setChoiceOpen(null);
      transitionToScene(completedScene + 1);
    }, 1250);
  }

  function raiseHand() {
    setHandRaised(true);
    setRaiseHandPrompt(false);
    setLineIndex(2);
    setWordIndex(0);
    setPlaying(true);
  }

  function selectPlan(plan) {
    if (!selectedPerson) {
      setActivityFeedback("Choose a person first.");
      return speakLabel(plan);
    }
    const correct = (selectedPerson === "Alex" && plan === "Western culture") || (selectedPerson === "Mia" && plan === "Family traditions");
    if (correct) {
      setPeopleMatches((value) => ({ ...value, [selectedPerson]: plan }));
      setActivityFeedback(`${selectedPerson} — ${plan}.`);
    } else {
      setMistakeCount((value) => value + 1);
      setActivityFeedback("Try again.");
      speakLabel(selectedPerson === "Alex" ? "I can teach people about Western culture." : "I want to share our family traditions.");
    }
    setSelectedPerson(null);
  }

  function startInteractiveStory() {
    promptAudio?.pause();
    setSceneIndex(0);
    setLineIndex(0);
    setWordIndex(0);
    setPlaying(true);
    setSingleReplay(false);
    setSceneComplete(false);
    setCollectedSightWords([]);
    setWaitingSightWord(null);
    setCollectingSightWord(null);
    setFlyingWord(null);
    setSightWordsOpen(false);
    setFestivalOpen(false);
    setFestivalMatches({});
    festivalDragRef.current = null;
    setDraggingTradition(null);
    setDragOverCountry(null);
    setChoiceOpen(null);
    setChoiceFeedback("");
    setPeopleOpen(false);
    setSelectedPerson(null);
    setPeopleMatches({});
    setActivityFeedback("");
    setCompletedActivities([]);
    setRaiseHandPrompt(false);
    setHandRaised(false);
    setStoryFinished(false);
    setMistakeCount(0);
    setLessonRating(0);
    setCourseScreen("story");
  }

  if (courseScreen !== "story") {
    return (
      <CourseJourney
        screen={courseScreen}
        selectedModule={selectedModule}
        moduleStars={moduleStars}
        onOpenUnit={() => setCourseScreen("lessons")}
        onOpenLesson={() => setCourseScreen("modules")}
        onOpenModule={(module) => { setSelectedModule(module); setCourseScreen("goal"); }}
        onOpenStory={startInteractiveStory}
        onResumeCourse={() => setCourseScreen("units")}
        onBack={() => setCourseScreen(courseScreen === "goal" ? "modules" : courseScreen === "modules" ? "lessons" : courseScreen === "lessons" ? "units" : "home")}
      />
    );
  }

  return (
    <main className="course-page">
      <section className="course-shell" ref={shellRef} aria-label="Lemon English lesson player">
        <div className={`story-stage ${transitioning ? "transitioning" : ""}`} ref={storyStageRef} style={{ "--zoom-x": `${transitionOrigin.x}%`, "--zoom-y": `${transitionOrigin.y}%` }}>
          <img className="scene-image" src={sceneBackground} alt={scene.alt} />
          <button className="lesson-exit" type="button" aria-label="Exit lesson" onClick={exitLesson}><ArrowLeft weight="bold" /><span>Exit</span></button>
          <header className="story-header">
            <div className="story-title"><h1>The Big Meeting</h1></div>
            <button
              className={`sight-words ${bagBump ? "bag-bump" : ""} ${sightWordsOpen ? "open" : ""}`}
              type="button"
              aria-label={`Sight Words ${collectedSightWords.length} of 5`}
              aria-expanded={sightWordsOpen}
              aria-controls="sight-word-collection"
              onClick={() => setSightWordsOpen((value) => !value)}
            >
              <span className="sight-bag" ref={bagRef}><BagSimple weight="fill" /><Star className="bag-star" weight="fill" /></span>
              <b>Sight Words</b><strong>{collectedSightWords.length}/5</strong><CaretDown className="sight-caret" weight="bold" />
            </button>
          </header>

          {sightWordsOpen && (
            <section className="sight-word-panel" id="sight-word-collection" aria-label="Collected Sight Words">
              <div className="sight-word-panel-heading"><span><BagSimple weight="fill" /></span><div><b>My Sight Words</b><small>{collectedSightWords.length} / {sightWordList.length} collected</small></div></div>
              <div className="sight-word-list">
                {collectedSightWords.map((word, index) => (
                  <button type="button" key={word} style={{ "--word-delay": `${index * 70}ms` }} onClick={() => speakLabel(word)}><CheckCircle weight="fill" /><b>{word}</b><SpeakerHigh weight="fill" /></button>
                ))}
                {Array.from({ length: sightWordList.length - collectedSightWords.length }, (_, index) => <span className="sight-word-empty" key={`empty-${index}`}><Star weight="regular" /><b>???</b></span>)}
              </div>
              {collectedSightWords.length === 0 && <p>Collect words in the story.</p>}
            </section>
          )}

          {sceneComplete && sceneIndex === 0 && !transitioning && (
            <>
              <div className="hotspot-prompt door-prompt">
                <span>Push the door.</span>
                <progress max="1" value={doorHoldProgress} aria-label="Door hold progress" />
              </div>
              <button
                className="door-hotspot"
                type="button"
                aria-label="Push and hold the door"
                onPointerDown={startDoorHold}
                onPointerUp={stopDoorHold}
                onPointerCancel={stopDoorHold}
                onPointerLeave={(event) => { if (event.buttons) stopDoorHold(); }}
                onKeyDown={(event) => { if (!event.repeat && (event.key === " " || event.key === "Enter")) startDoorHold(); }}
                onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") stopDoorHold(); }}
              ><HandTap weight="fill" /></button>
            </>
          )}

          {raiseHandPrompt && (
            <div className="raise-hand-wrap">
              <div className="hotspot-prompt hand-prompt hold-action-prompt">
                <span>Raise your hand.</span>
                <progress max="1" value={raiseHoldProgress} aria-label="Raise hand hold progress" />
              </div>
              <button
                className="raise-hand-action"
                type="button"
                aria-label="Press and hold to raise your hand"
                onPointerDown={startRaiseHold}
                onPointerUp={stopRaiseHold}
                onPointerCancel={stopRaiseHold}
                onPointerLeave={(event) => { if (event.buttons) stopRaiseHold(); }}
                onKeyDown={(event) => { if (!event.repeat && (event.key === " " || event.key === "Enter")) startRaiseHold(); }}
                onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") stopRaiseHold(); }}
              ><HandPalm weight="fill" /></button>
            </div>
          )}

          {festivalOpen && (
            <div className="exercise-layer">
              <section
                className="exercise-modal tradition-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="festival-title"
                onPointerMove={moveTraditionDrag}
                onPointerUp={finishTraditionDrag}
                onPointerCancel={finishTraditionDrag}
              >
                <div className="exercise-heading">
                  <button className="round-icon sound-icon" type="button" aria-label="Hear the question" onClick={() => speakLabel("Match each tradition with the country.")}><SpeakerHigh weight="fill" /></button>
                  <h2 id="festival-title">Match each tradition with the country.</h2>
                  <button className="back-conversation" type="button" onClick={backToConversation}><ArrowCounterClockwise weight="bold" /> <span>Back to the conversation</span></button>
                </div>
                <div className="country-drop-grid">
                  {countries.map((country) => {
                    const placedName = festivalMatches[country.name];
                    const placed = festivals.find((festival) => festival.name === placedName);
                    return (
                      <article className={`country-drop-card ${placed ? "filled" : ""} ${dragOverCountry === country.name ? "drag-over" : ""}`} data-country-card={country.name} key={country.name}>
                        <div className="country-drop-heading"><img src={country.image} alt={`${country.name} flag`} /><strong>{country.name}</strong><button type="button" aria-label={`Hear ${country.name}`} onClick={() => speakLabel(country.name)}><SpeakerHigh weight="fill" /></button></div>
                        <div className={`country-drop ${placed ? "filled" : ""} ${dragOverCountry === country.name ? "drag-over" : ""}`} data-country={country.name}>
                          {placed ? (
                            <button className="placed-tradition" type="button" onPointerDown={(event) => startTraditionDrag(event, placed)} onPointerMove={moveTraditionDrag} onPointerUp={finishTraditionDrag} onPointerCancel={finishTraditionDrag}>
                              <img src={placed.image} alt="" draggable={false} /><b>{placed.name}</b>
                            </button>
                          ) : <span>Drop here</span>}
                        </div>
                      </article>
                    );
                  })}
                </div>
                <div className="tradition-source-grid">
                  {festivals.map((festival) => {
                    const placed = Object.values(festivalMatches).includes(festival.name);
                    return (
                      <button
                        className={`tradition-drag-card ${placed ? "is-placed" : ""}`}
                        type="button"
                        key={festival.name}
                        aria-hidden={placed}
                        tabIndex={placed ? -1 : 0}
                        onPointerDown={(event) => { if (!placed) startTraditionDrag(event, festival); }}
                        onPointerMove={moveTraditionDrag}
                        onPointerUp={finishTraditionDrag}
                        onPointerCancel={finishTraditionDrag}
                      ><img src={festival.image} alt={festival.name} draggable={false} /><b>{festival.name}</b><SpeakerHigh weight="fill" /></button>
                    );
                  })}
                </div>
                <div className="tradition-actions">
                  <p className="exercise-feedback" aria-live="polite">{activityFeedback || "Drag each picture into a country."}</p>
                  <button className="check-answer" type="button" disabled={Object.keys(festivalMatches).length !== countries.length} onClick={checkFestivalMatches}>Check Answer</button>
                </div>
              </section>
              {draggingTradition && <div className="tradition-drag-ghost" aria-hidden="true" style={{ left: draggingTradition.left, top: draggingTradition.top, width: draggingTradition.width, height: draggingTradition.height }}><img src={draggingTradition.image} alt="" /><b>{draggingTradition.name}</b></div>}
            </div>
          )}

          {choiceOpen !== null && (
            <div className="exercise-layer">
              <section className="exercise-modal choice-modal" role="dialog" aria-modal="true" aria-labelledby="choice-title">
                <div className="exercise-heading">
                  <button className="round-icon sound-icon" type="button" aria-label="Hear the question" onClick={() => speakLabel(choiceActivities[choiceOpen].question)}><SpeakerHigh weight="fill" /></button>
                  <h2 id="choice-title">{choiceActivities[choiceOpen].question}</h2>
                  <button className="back-conversation" type="button" onClick={backToConversation}><ArrowCounterClockwise weight="bold" /> <span>Back to the conversation</span></button>
                </div>
                <div className="image-choice-board">
                  {choiceActivities[choiceOpen].options.map((option, index) => (
                    <article className="image-choice-card" key={option.label} style={{ animationDelay: `${index * 160}ms` }}>
                      <button className="choice-image-button" type="button" onClick={() => selectChoice(option)}><img src={option.image} alt={option.label} /><b>{option.label}</b></button>
                      <button className="choice-sound" type="button" aria-label={`Hear ${option.label}`} onClick={() => speakLabel(option.label)}><SpeakerHigh weight="fill" /></button>
                    </article>
                  ))}
                </div>
                <p className="exercise-feedback" aria-live="polite">{choiceFeedback || "Choose one picture."}</p>
              </section>
            </div>
          )}

          {peopleOpen && (
            <div className="exercise-layer">
              <section className="exercise-modal people-modal" role="dialog" aria-modal="true" aria-labelledby="people-title">
                <div className="exercise-heading">
                  <button className="round-icon sound-icon" type="button" aria-label="Hear the question" onClick={() => speakLabel("Match each person with the plan.")}><SpeakerHigh weight="fill" /></button>
                  <h2 id="people-title">Match each person with the plan.</h2>
                  <button className="back-conversation" type="button" onClick={backToConversation}><ArrowCounterClockwise weight="bold" /> <span>Back to the conversation</span></button>
                </div>
                <div className="people-match-board">
                  <div className="matching-column">
                    {["Alex", "Mia"].map((person) => (
                      <button className={`match-item person-item ${selectedPerson === person ? "selected" : ""} ${peopleMatches[person] ? "matched" : ""}`} type="button" key={person} onClick={() => { if (!peopleMatches[person]) { setSelectedPerson(person); speakLabel(person); } }}><img src={avatar[person]} alt={`${person} avatar`} /><b>{person}</b>{peopleMatches[person] ? <CheckCircle weight="fill" /> : <SpeakerHigh weight="fill" />}</button>
                    ))}
                  </div>
                  <div className="matching-column shuffled-plans">
                    {finalPlanOrder.map((plan) => (
                      <button className={`match-item plan-item ${Object.values(peopleMatches).includes(plan) ? "matched" : ""}`} type="button" key={plan} onClick={() => selectPlan(plan)}><b>{plan}</b>{Object.values(peopleMatches).includes(plan) ? <CheckCircle weight="fill" /> : <SpeakerHigh weight="fill" />}</button>
                    ))}
                  </div>
                </div>
                <p className="exercise-feedback" aria-live="polite">{activityFeedback || "Tap one item on each side."}</p>
              </section>
            </div>
          )}

          {transitioning && <div className="scene-transition" aria-hidden="true" />}
        </div>

        <footer className="language-bar">
          <img className="speaker-avatar" src={avatar[current.speaker]} alt={`${current.speaker} avatar`} />
          <div className="subtitle-area">
            <strong>{current.speaker}</strong>
            <p aria-live="polite">
              {words.map((word, index) => {
                const isWaiting = waitingSightWord?.wordIndex === index;
                const key = sightWordTokens[cleanToken(word)];
                const isCollected = key && collectedSightWords.includes(key);
                if (isWaiting) return <button className="sight-word-target current-word" type="button" key={`${word}-${index}`} onClick={collectSightWord}>{word}</button>;
                return <span className={`${(playing || collectingSightWord) && index === wordIndex ? "current-word" : ""} ${isCollected ? "collected-word" : ""}`} key={`${word}-${index}`}>{word} </span>;
              })}
            </p>
            {(waitingSightWord || collectingSightWord) && <button className="sight-prompt" key={promptPulse} type="button" onClick={nudgeSightWord}><HandTap weight="fill" /> Tap the word.</button>}
            <div className="replay-track">
              <div className="line-dots" aria-label={`Line ${lineIndex + 1} of ${scene.lines.length}`}>{scene.lines.map((_, index) => <button className={index === lineIndex ? "active" : ""} type="button" disabled={Boolean(waitingSightWord || collectingSightWord || raiseHandPrompt)} key={index} aria-label={`Replay line ${index + 1}`} onClick={() => replayLine(index)} />)}</div>
            </div>
          </div>
          <div className="player-controls">
            <button className="round-icon replay-button" type="button" aria-label="Replay current line" onClick={() => replayLine(lineIndex)}><ArrowCounterClockwise weight="bold" /></button>
            <span className="control-divider" />
            <span className="speed-play-group">
              <button className="speed-control" type="button" aria-label={`Playback speed ${speed} times`} onClick={() => setSpeed((value) => (value === 0.8 ? 1 : value === 1 ? 1.2 : 0.8))}>{speed.toFixed(1)}x</button>
              <button className="round-icon play-button" type="button" aria-label={playing ? "Pause dialogue" : "Play dialogue"} onClick={togglePlayback}><Play weight="fill" /></button>
            </span>
          </div>
          <audio
            className="line-audio"
            ref={lineAudioRef}
            src={audioManifest[current.text]}
            preload="auto"
            onTimeUpdate={handleLineTimeUpdate}
            onEnded={handleLineEnded}
          />
        </footer>

        {storyFinished && (
          <div className="lesson-result-layer" role="dialog" aria-modal="true" aria-labelledby="lesson-result-title">
            <section className="lesson-result-card">
              <span className="result-kicker">LESSON COMPLETE · 闯关完成</span>
              <h2 id="lesson-result-title">Amazing work!</h2>
              <p>{lessonRating === 3 ? "所有挑战一次完成，你的专注力太棒了！" : "课程挑战已经完成，再试一次就有机会获得三星！"}</p>
              <div className="lesson-result-stars" aria-label={`${lessonRating} of 3 stars`}>
                {[1, 2, 3].map((star) => <Star className={star <= lessonRating ? "earned" : ""} weight={star <= lessonRating ? "fill" : "regular"} style={{ "--star-delay": `${220 + star * 260}ms` }} key={star} />)}
              </div>
              <div className="result-summary">
                <span><BagSimple weight="fill" /><b>{collectedSightWords.length}/5</b><small>Sight Words</small></span>
                <span><CheckCircle weight="fill" /><b>{mistakeCount === 0 ? "Perfect" : `${mistakeCount} retry`}</b><small>Challenge score</small></span>
              </div>
              <div className="result-actions">
                <button className="result-secondary" type="button" onClick={startInteractiveStory}><ArrowCounterClockwise weight="bold" /> Try Again</button>
                <button className="result-primary" type="button" onClick={() => { setStoryFinished(false); setSightWordsOpen(false); setCourseScreen("lessons"); }}>Next Lesson <CaretRight weight="bold" /></button>
                <button className="result-home" type="button" onClick={() => { setStoryFinished(false); setSightWordsOpen(false); setCourseScreen("home"); }}><House weight="fill" /> Home</button>
              </div>
            </section>
          </div>
        )}

        {flyingWord && <span className="flying-sight-word" style={{ left: flyingWord.left, top: flyingWord.top, "--fly-x": `${flyingWord.dx}px`, "--fly-y": `${flyingWord.dy}px` }}>{flyingWord.word}</span>}
      </section>
    </main>
  );
}
