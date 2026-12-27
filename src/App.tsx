import { useEffect, useMemo, useState } from "react";
import {
  logicQuestions,
  numberQuestions,
  patternQuestions,
  type GameQuestion,
  type PatternOption,
} from "./gameData";

type Screen = "landing" | "dashboard" | "number" | "logic" | "pattern" | "complete" | "gift";

const STORAGE_KEY = "birthday-quest-progress-v1";

const levelMeta = [
  {
    id: 1,
    eyebrow: "Numerical reasoning",
    title: "Number Sequence",
    description: "Decode the logic hiding between numbers.",
    screen: "number" as Screen,
    icon: "∑",
  },
  {
    id: 2,
    eyebrow: "Deductive reasoning",
    title: "Logic Detective",
    description: "Connect every clue. Eliminate every doubt.",
    screen: "logic" as Screen,
    icon: "⌕",
  },
  {
    id: 3,
    eyebrow: "Abstract reasoning",
    title: "Pattern Recognition",
    description: "See what others miss in shapes and motion.",
    screen: "pattern" as Screen,
    icon: "◇",
  },
];

function Brand() {
  return (
    <div className="brand" aria-label="Birthday Quest">
      <span className="brand-mark">BQ</span>
      <span>BIRTHDAY QUEST</span>
    </div>
  );
}

function TopBar({ completed, onHome }: { completed: number; onHome: () => void }) {
  return (
    <header className="topbar">
      <button className="brand-button" onClick={onHome} aria-label="Back to mission dashboard">
        <Brand />
      </button>
      <div className="top-progress">
        <span>MISSION PROGRESS</span>
        <strong>{Math.round((completed / 3) * 100)}%</strong>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(completed / 3) * 100}%` }} />
        </div>
      </div>
    </header>
  );
}

function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <main className="landing page-enter">
      <div className="landing-nav">
        <Brand />
        <span className="level-indicator">LEVEL 0/3</span>
      </div>
      <div className="landing-layout">
        <section className="hero-copy">
          <div className="eyebrow">
            <span /> INCOMING TRANSMISSION
          </div>
          <h1>
            READY FOR A<br />
            <em>CHALLENGE?</em>
          </h1>
          <p>
            Three challenges. One secret reward.
            <br />
            Think you can make it?
          </p>
          <button className="primary-btn" onClick={onStart}>
            START MISSION <span aria-hidden="true">→</span>
          </button>
          <div className="system-note">
            <i /> SYSTEM ONLINE · ACCESS GRANTED
          </div>
        </section>
        <section className="mystery-stage" aria-label="A mysterious locked reward">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="pixel p1" />
          <div className="pixel p2" />
          <div className="pixel p3" />
          <div className="mystery-box">
            <div className="box-lid">
              <span />
            </div>
            <div className="box-body">
              <span className="question-mark">?</span>
            </div>
            <div className="box-shadow" />
          </div>
          <div className="classified">
            REWARD: <strong>CLASSIFIED</strong>
          </div>
        </section>
      </div>
      <div className="scroll-cue">
        SCROLL TO INITIALIZE <span>↓</span>
      </div>
    </main>
  );
}

function GameDashboard({
  completed,
  onSelect,
  onReset,
}: {
  completed: number;
  onSelect: (screen: Screen) => void;
  onReset: () => void;
}) {
  return (
    <main className="app-shell page-enter">
      <TopBar completed={completed} onHome={() => undefined} />
      <section className="dashboard">
        <div className="dashboard-heading">
          <div>
            <div className="eyebrow">
              <span /> MISSION CONTROL
            </div>
            <h2>
              SELECT YOUR <em>CHALLENGE</em>
            </h2>
            <p>Complete each trial in order. Your final reward remains classified.</p>
          </div>
          <div
            className="mission-ring"
            style={{ "--progress": `${completed * 120}deg` } as React.CSSProperties}
          >
            <strong>
              {completed}
              <small>/3</small>
            </strong>
            <span>COMPLETE</span>
          </div>
        </div>

        <div className="level-grid">
          {levelMeta.map((level) => {
            const isCompleted = completed >= level.id;
            const isAvailable = completed + 1 === level.id;
            const isLocked = completed + 1 < level.id;
            return (
              <article
                key={level.id}
                className={`level-card ${isCompleted ? "completed" : ""} ${isLocked ? "locked" : ""}`}
              >
                <div className="level-card-top">
                  <span className="level-number">0{level.id}</span>
                  <span
                    className={`status ${isCompleted ? "done" : isAvailable ? "available" : ""}`}
                  >
                    {isCompleted ? "✓ COMPLETED" : isAvailable ? "● AVAILABLE" : "▣ LOCKED"}
                  </span>
                </div>
                <div className="level-icon">{level.icon}</div>
                <span className="card-eyebrow">{level.eyebrow}</span>
                <h3>{level.title}</h3>
                <p>{level.description}</p>
                <button
                  disabled={isLocked}
                  onClick={() => onSelect(level.screen)}
                  className="level-button"
                >
                  {isCompleted ? "PLAY AGAIN" : isAvailable ? "ENTER LEVEL" : "LOCKED"}
                  <span>{isLocked ? "⌁" : "→"}</span>
                </button>
              </article>
            );
          })}
        </div>
        <div className="dashboard-footer">
          <span>SESSION SAVED AUTOMATICALLY</span>
          <button className="text-button" onClick={onReset}>
            RESET MISSION
          </button>
        </div>
      </section>
    </main>
  );
}

function QuestionGame({
  title,
  category,
  questions,
  completed,
  onBack,
  onComplete,
}: {
  title: string;
  category: string;
  questions: GameQuestion[];
  completed: number;
  onBack: () => void;
  onComplete: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const question = questions[index];

  const choose = (optionIndex: number) => {
    if (feedback === "correct") return;
    setSelected(optionIndex);
    setFeedback(optionIndex === question.answer ? "correct" : "wrong");
  };

  const next = () => {
    if (feedback !== "correct") return;
    if (index === questions.length - 1) {
      onComplete();
      return;
    }
    setIndex((current) => current + 1);
    setSelected(null);
    setFeedback(null);
  };

  return (
    <main className="app-shell page-enter">
      <TopBar completed={completed} onHome={onBack} />
      <section className="game-page">
        <button className="back-button" onClick={onBack}>
          ← BACK TO MISSION CONTROL
        </button>
        <div className="game-header">
          <div>
            <span className="card-eyebrow">{category}</span>
            <h2>{title}</h2>
          </div>
          <div className="question-count">
            <span>QUESTION</span>
            <strong>
              0{index + 1}
              <small>/0{questions.length}</small>
            </strong>
          </div>
        </div>
        <div className="question-steps" aria-label={`Question ${index + 1} of ${questions.length}`}>
          {questions.map((_, step) => (
            <i key={step} className={step <= index ? "active" : ""} />
          ))}
        </div>

        <article className="puzzle-panel">
          <div className="puzzle-tag">{question.tag}</div>
          {question.story && <p className="story">{question.story}</p>}
          {question.clues && (
            <div className="clue-board">
              <span>CASE FILE · CLUES</span>
              <ol>
                {question.clues.map((clue) => (
                  <li key={clue}>{clue}</li>
                ))}
              </ol>
            </div>
          )}
          <h3>{question.prompt}</h3>
          {question.sequence && (
            <div className="number-sequence">
              {question.sequence.map((number, i) => (
                <span key={`${number}-${i}`} className={number === "?" ? "unknown" : ""}>
                  {number}
                </span>
              ))}
            </div>
          )}
          <div className="answer-grid">
            {question.options.map((option, optionIndex) => (
              <button
                key={option}
                className={`answer-option ${selected === optionIndex ? feedback : ""}`}
                onClick={() => choose(optionIndex)}
              >
                <span>{String.fromCharCode(65 + optionIndex)}</span>
                {option}
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`feedback ${feedback}`}>
              <div className="feedback-icon">{feedback === "correct" ? "✓" : "×"}</div>
              <div>
                <strong>
                  {feedback === "correct" ? "LOGIC CONFIRMED" : "NOT QUITE. RECALIBRATE."}
                </strong>
                <p>
                  {feedback === "correct"
                    ? question.explanation
                    : "That answer breaks one of the rules. Review the pattern and try again."}
                </p>
              </div>
            </div>
          )}

          <div className="puzzle-footer">
            <span>
              {feedback === "correct" ? "ANALYSIS COMPLETE" : "SELECT THE ONLY VALID ANSWER"}
            </span>
            <button
              className="primary-btn compact"
              disabled={feedback !== "correct"}
              onClick={next}
            >
              {index === questions.length - 1 ? "COMPLETE LEVEL" : "NEXT QUESTION"} <span>→</span>
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}

function PatternVisual({ items }: { items: PatternOption[] }) {
  return (
    <div className="pattern-row">
      {items.map((item, index) => (
        <div className={`pattern-tile ${item.tone || ""}`} key={`${item.symbol}-${index}`}>
          <span style={{ transform: `rotate(${item.rotate || 0}deg)` }}>{item.symbol}</span>
        </div>
      ))}
      <span className="pattern-arrow">→</span>
      <div className="pattern-tile unknown">?</div>
    </div>
  );
}

function PatternGame({
  completed,
  onBack,
  onComplete,
}: {
  completed: number;
  onBack: () => void;
  onComplete: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const question = patternQuestions[index];

  const choose = (optionIndex: number) => {
    if (feedback === "correct") return;
    setSelected(optionIndex);
    setFeedback(optionIndex === question.answer ? "correct" : "wrong");
  };

  const next = () => {
    if (feedback !== "correct") return;
    if (index === patternQuestions.length - 1) return onComplete();
    setIndex((value) => value + 1);
    setSelected(null);
    setFeedback(null);
  };

  return (
    <main className="app-shell page-enter">
      <TopBar completed={completed} onHome={onBack} />
      <section className="game-page">
        <button className="back-button" onClick={onBack}>
          ← BACK TO MISSION CONTROL
        </button>
        <div className="game-header">
          <div>
            <span className="card-eyebrow">Abstract reasoning</span>
            <h2>Pattern Recognition</h2>
          </div>
          <div className="question-count">
            <span>SEQUENCE</span>
            <strong>
              0{index + 1}
              <small>/03</small>
            </strong>
          </div>
        </div>
        <div className="question-steps">
          {patternQuestions.map((_, step) => (
            <i key={step} className={step <= index ? "active" : ""} />
          ))}
        </div>
        <article className="puzzle-panel pattern-panel">
          <div className="puzzle-tag">{question.tag}</div>
          <h3>{question.prompt}</h3>
          <PatternVisual items={question.items} />
          <p className="select-label">SELECT THE MISSING SYMBOL</p>
          <div className="visual-options">
            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                className={`visual-option ${selected === optionIndex ? feedback : ""}`}
                onClick={() => choose(optionIndex)}
              >
                <small>{String.fromCharCode(65 + optionIndex)}</small>
                <span style={{ transform: `rotate(${option.rotate || 0}deg)` }}>
                  {option.symbol}
                </span>
              </button>
            ))}
          </div>
          {feedback && (
            <div className={`feedback ${feedback}`}>
              <div className="feedback-icon">{feedback === "correct" ? "✓" : "×"}</div>
              <div>
                <strong>
                  {feedback === "correct" ? "PATTERN DECODED" : "SEQUENCE INTERRUPTED"}
                </strong>
                <p>
                  {feedback === "correct"
                    ? question.explanation
                    : "That symbol does not complete every rule. Try another angle."}
                </p>
              </div>
            </div>
          )}
          <div className="puzzle-footer">
            <span>DIFFICULTY · {question.difficulty}</span>
            <button
              className="primary-btn compact"
              disabled={feedback !== "correct"}
              onClick={next}
            >
              {index === 2 ? "FINISH MISSION" : "NEXT SEQUENCE"} <span>→</span>
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}

function CompletionPage({
  onClaim,
  onDashboard,
}: {
  onClaim: () => void;
  onDashboard: () => void;
}) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${(i % 8) * -0.35}s`,
        color: ["#ff1493", "#a78bfa", "#ffffff", "#ffb6d5"][i % 4],
      })),
    [],
  );
  return (
    <main className="completion page-enter">
      <div className="confetti" aria-hidden="true">
        {confetti.map((piece, i) => (
          <i
            key={i}
            style={{ left: piece.left, animationDelay: piece.delay, background: piece.color }}
          />
        ))}
      </div>
      <div className="completion-content">
        <Brand />
        <div className="victory-emblem">
          <span>✓</span>
        </div>
        <div className="eyebrow centered">
          <span /> ALL SYSTEMS CLEARED <span />
        </div>
        <h1>
          MISSION
          <br />
          <em>COMPLETED!</em>
        </h1>
        <p>Congratulations! You've successfully completed all challenges.</p>
        <div className="complete-bar">
          <div>
            <span>OVERALL PROGRESS</span>
            <strong>100%</strong>
          </div>
          <i>
            <b />
          </i>
        </div>
        <button className="primary-btn claim" onClick={onClaim}>
          CLAIM YOUR REWARD <span>→</span>
        </button>
        <button className="text-button" onClick={onDashboard}>
          RETURN TO LEVELS
        </button>
      </div>
    </main>
  );
}

const gallery = [
  { src: "/assets/memory-01.jpg", label: "Fotonya sebenernya nemu di IG kelas trus gue comot buat dijadiin acuan gambar yang lain. Soalnya gue juga lupa sama fisik lu. Wajarlah kurang lebih 9 tahun yang lalu. Buram di ingatan gue kenangannya, oiya foto lu di tiktok konten KAI juga harus nanya dulu ke latip, apakah ini adalah sosok Abang Dian?, lalu divalidasi oleh latip klo itu foto lu hehe :D", rotate: "-4deg" },
  { src: "/assets/memory-02.jpg", label: "Memori pendek gue berkata: wah keren banget. Trus pernah di tegur pak joni, inget  gue duduk di belakang lu? nah gue di tegur begini: heh ngapain kamu? udh selesai?!. Padahal kepala lu ngalangin tulisannya pak joni abis itu gue terpukau deh sama lu. Akhirnya kena marah pak joni ;(", rotate: "3deg" },
  { src: "/assets/memory-03.jpg", label: "Sebenernya ini keren, pake atribut pramuka emang bikin keren tapi yang lebih keren adalah... emm ga tau tebak aja sendiri, mikir kids wleeeek :b", rotate: "-2deg" },
  { src: "/assets/memory-04.jpg", label: "Nah ini, gue suka liat lu senyum terus. Karena gue cuman bisa liat dari jauh ya ingetan gue cuman ini. Ihhhhh jeleknya pas lu tidur di kelas, mukalu kusut kayak mau nerkam orang, serem banget apalagi matanya merah... AAAAAAAAAAA kembaran sama buto ijo matanya rawr", rotate: "4deg" },
];

function GiftReveal({ onDashboard }: { onDashboard: () => void }) {
  const [opened, setOpened] = useState(false);
  const [videoError, setVideoError] = useState(false);
  return (
    <main className={`reward-page page-enter ${opened ? "opened" : ""}`}>
      {!opened ? (
        <section className="gift-intro">
          <Brand />
          <div className="eyebrow centered">
            <span /> ENCRYPTED REWARD DETECTED <span />
          </div>
          <h1>
            A LITTLE SOMETHING
            <br />
            <em>FOR YOU</em>
          </h1>
          <button
            className="gift-box-button"
            onClick={() => setOpened(true)}
            aria-label="Open the mystery gift"
          >
            <div className="mystery-box large">
              <div className="box-lid">
                <span />
              </div>
              <div className="box-body">
                <span className="gift-ribbon" />
              </div>
              <div className="box-shadow" />
            </div>
            <span>CLICK TO UNLOCK</span>
          </button>
        </section>
      ) : (
        <section className="memories">
          <div className="memory-hero inverted-hero">
            <Brand />
            <span className="chapter">THE FINAL CHAPTER</span>
            <h1>
              HAPPY
              <br />
              <em>BIRTHDAY!</em>
            </h1>
            <p>
              For the memories made, the lessons learned,
              <br />
              and the exciting adventures yet to come.
            </p>
          </div>

          <div className="video-section">
            <div className="section-label">01 · PRESS PLAY</div>
            <div className="video-frame">
              {!videoError ? (
                <video
                  controls
                  preload="metadata"
                  poster="/assets/video-poster.svg"
                  onError={() => setVideoError(true)}
                >
                  <source src="/assets/video-poster.mp4" type="video/mp4" />
                </video>
              ) : (
                <div className="video-placeholder">
                  <span>▶</span>
                  <strong>YOUR MEMORY FILM GOES HERE</strong>
                  <p>
                    Add <code>memories.mp4</code> to <code>public/assets</code>
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="gallery-section">
            <div className="section-label">02 · MEMORY ARCHIVE</div>
            <h2>
              Moments worth <em>keeping.</em>
            </h2>
            <div className="polaroid-grid">
              {gallery.map((photo, i) => (
                <figure
                  className="polaroid"
                  key={photo.src}
                  style={{ "--rotation": photo.rotate } as React.CSSProperties}
                >
                  <img src={photo.src} alt={`Birthday memory ${i + 1}`} />
                  <figcaption>{photo.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="message-section">
            <div className="message-card">
              <span className="message-number">03</span>
              <div className="section-label">A MESSAGE FOR YOU</div>
              <h2>Happy Birthday!</h2>
              <div className="letter">
                <p>Akhirnya...</p>
                <p>
                  Mungkin tantangan ini nggak seberapa dibandingin sama berbagai hal yang udah lu hadapin selama ini. Tapi semoga di umur yang baru ini, lu selalu punya alasan buat tersenyum, semangat buat nyobain hal-hal baru, dan keberanian buat menghadapi setiap tantangan yang datang.
                </p>
                <p>Dan bertambahnya umur kali ini membawa lebih banyak kesempatan baik, pengalaman seru, pencapaian baru, tentunya hal-hal yang bisa bikin lu bangga sama diri sendiri.</p>
                <p>Keep growing, keep exploring, and never stop being curious.</p>
                <p>
                  <strong>Wishing you more happiness, success, and exciting adventures ahead!</strong>
                </p>
              </div>
              <span className="signature">Enjoy your special day! dari Princess Anin yang cantik dan baik hati♡</span>
            </div>
          </div>
          <footer className="memory-footer">
            <Brand />
            <button className="text-button" onClick={onDashboard}>
              PLAY THE QUEST AGAIN
            </button>
          </footer>
        </section>
      )}
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [completed, setCompleted] = useState(() => {
    try {
      return Math.min(3, Number(localStorage.getItem(STORAGE_KEY)) || 0);
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(completed));
  }, [completed]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [screen]);

  const selectLevel = (next: Screen) => {
    const level = levelMeta.find((item) => item.screen === next);
    if (level && level.id <= completed + 1) setScreen(next);
  };

  const finishLevel = (level: number) => {
    const nextCompleted = Math.max(completed, level);
    setCompleted(nextCompleted);
    setScreen(level === 3 ? "complete" : "dashboard");
  };

  const reset = () => {
    setCompleted(0);
    setScreen("landing");
  };

  if (screen === "landing") return <LandingPage onStart={() => setScreen("dashboard")} />;
  if (screen === "dashboard")
    return <GameDashboard completed={completed} onSelect={selectLevel} onReset={reset} />;
  if (screen === "number")
    return (
      <QuestionGame
        title="Number Sequence"
        category="Level 01 · Numerical reasoning"
        questions={numberQuestions}
        completed={completed}
        onBack={() => setScreen("dashboard")}
        onComplete={() => finishLevel(1)}
      />
    );
  if (screen === "logic")
    return (
      <QuestionGame
        title="Logic Detective"
        category="Level 02 · Deductive reasoning"
        questions={logicQuestions}
        completed={completed}
        onBack={() => setScreen("dashboard")}
        onComplete={() => finishLevel(2)}
      />
    );
  if (screen === "pattern")
    return (
      <PatternGame
        completed={completed}
        onBack={() => setScreen("dashboard")}
        onComplete={() => finishLevel(3)}
      />
    );
  if (screen === "complete")
    return (
      <CompletionPage
        onClaim={() => setScreen("gift")}
        onDashboard={() => setScreen("dashboard")}
      />
    );
  return <GiftReveal onDashboard={() => setScreen("dashboard")} />;
}
