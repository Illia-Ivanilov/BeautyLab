"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { useBooking } from "@/components/booking-context";
import { askQuestion, moodboard, quiz, type QuizImage, type QuizOption } from "@/data/quiz";
import { formatDuration, formatPrice, type CategoryId, type Occasion, type Style } from "@/data/salon";
import { buildLook, summary, type TimeLimit } from "@/lib/quiz";

type Answers = { occasion?: Occasion; areas: CategoryId[]; style?: Style; timeLimit?: TimeLimit };
type Value = string | number;

const steps = [
  { key: "occasion", multi: false, ...quiz.occasion },
  { key: "areas", multi: true, ...quiz.areas },
  { key: "style", multi: false, ...quiz.style },
  { key: "timeLimit", multi: false, ...quiz.time },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function Photo({ image, sizes }: { image: QuizImage; sizes: string }) {
  if (!image.src) return <div role="img" aria-label={image.alt} className="size-full bg-gradient-to-b from-blush to-sand" />;
  return (
    <Image src={image.src} alt={image.alt} fill sizes={sizes} style={{ objectPosition: image.position }} className="photo-grade object-cover" />
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

function OptionCard({
  type,
  name,
  option,
  checked,
  onChange,
  onPointer,
  onEnter,
}: {
  type: "radio" | "checkbox";
  name: string;
  option: QuizOption<Value>;
  checked: boolean;
  onChange: () => void;
  /** Mouse or touch click (not a keyboard-generated one). */
  onPointer: () => void;
  onEnter: () => void;
}) {
  return (
    <label className="group relative block w-[calc(50%-0.5rem)] cursor-pointer transition-transform duration-300 motion-reduce:transition-none sm:w-44 [@media(hover:hover)]:hover:-translate-y-1">
      <input
        className="peer sr-only"
        type={type}
        name={name}
        value={option.value}
        checked={checked}
        onChange={onChange}
        // Arrow keys also fire click on radios; `detail` is 0 for those, so only real clicks advance.
        onClick={(e) => e.detail > 0 && onPointer()}
        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), onEnter())}
      />
      <span className="block overflow-hidden rounded-t-full border border-espresso/20 bg-ivory peer-checked:border-gold peer-checked:ring-2 peer-checked:ring-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-espresso">
        <span className="relative block aspect-[4/5] bg-gradient-to-b from-blush to-sand">
          {option.image ? (
            <Photo image={option.image} sizes="176px" />
          ) : (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center font-serif text-5xl text-muted">
              {option.glyph}
            </span>
          )}
        </span>
        <span className="flex min-h-14 items-center justify-center px-3 py-3 text-center text-sm">{option.label}</span>
      </span>
      <span className="pointer-events-none absolute right-2 bottom-12 flex size-6 items-center justify-center rounded-full bg-espresso text-ivory opacity-0 peer-checked:opacity-100">
        <Check />
      </span>
    </label>
  );
}

function StepView({
  step,
  index,
  values,
  onChange,
  onAdvance,
  focusHeading,
}: {
  step: (typeof steps)[number];
  index: number;
  values: Value[];
  onChange: (values: Value[]) => void;
  onAdvance: () => void;
  focusHeading: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focusHeading) heading.current?.focus({ preventScroll: true });
    // Only on mount: the step view is remounted for every question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const options: QuizOption<Value>[] = step.options;
  const toggle = (v: Value) => onChange(options.map((o) => o.value).filter((x) => (x === v ? !values.includes(x) : values.includes(x))));
  const Group = step.multi ? "fieldset" : "div";

  return (
    <Group
      {...(step.multi ? {} : { role: "radiogroup", "aria-labelledby": `quiz-q-${index}` })}
      className="m-0 min-w-0 border-0 p-0"
    >
      {step.multi ? (
        <legend className="w-full p-0">
          <h3 ref={heading} tabIndex={-1} className="text-center font-serif text-4xl leading-[1.05] outline-none md:text-5xl">
            {step.question}
          </h3>
        </legend>
      ) : (
        <h3 id={`quiz-q-${index}`} ref={heading} tabIndex={-1} className="text-center font-serif text-4xl leading-[1.05] outline-none md:text-5xl">
          {step.question}
        </h3>
      )}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {options.map((o) => (
          <OptionCard
            key={o.value}
            type={step.multi ? "checkbox" : "radio"}
            name={`quiz-${step.key}`}
            option={o}
            checked={values.includes(o.value)}
            onChange={() => (step.multi ? toggle(o.value) : onChange([o.value]))}
            onPointer={() => !step.multi && (onChange([o.value]), onAdvance())}
            onEnter={() => {
              if (step.multi ? values.length > 0 : true) {
                if (!step.multi) onChange([o.value]);
                onAdvance();
              }
            }}
          />
        ))}
      </div>
      {step.multi && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            disabled={values.length === 0}
            onClick={onAdvance}
            className="inline-flex min-h-12 items-center justify-center bg-espresso px-10 text-sm text-ivory disabled:opacity-40"
          >
            {quiz.next}
          </button>
          {values.length === 0 && <p className="text-sm text-muted">{quiz.areasHint}</p>}
        </div>
      )}
    </Group>
  );
}

function PriceCount({ value, reduce }: { value: number; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const controls = animate(0, value, { duration: 1.2, delay: 0.6, ease: "easeOut", onUpdate: (v) => (el.textContent = formatPrice(Math.round(v))) });
    return () => controls.stop();
  }, [value, reduce]);
  return <span ref={ref}>{formatPrice(value)}</span>;
}

function scrollToId(id: string, reduce: boolean) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function Result({ answers, onRestart, reduce, focusHeading }: { answers: Required<Answers>; onRestart: () => void; reduce: boolean; focusHeading: boolean }) {
  const booking = useBooking();
  const heading = useRef<HTMLHeadingElement>(null);
  const look = buildLook(answers);
  useEffect(() => {
    if (focusHeading) heading.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const areaLabels = quiz.areas.options.filter((o) => answers.areas.includes(o.value)).map((o) => o.label);
  const timeLabel = quiz.time.options.find((o) => o.value === answers.timeLimit)?.label ?? "";
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  } as const);

  const book = () => {
    booking.fill(
      {
        services: look.services.map((s) => s.id),
        // The form has one master field: only prefill when a single master covers the set.
        ...(look.masters.length === 1 ? { master: look.masters[0].id } : {}),
        comment: summary(look, areaLabels, timeLabel),
      },
      "quiz",
    );
  };

  const ask = () => {
    // Item 7 (chat) listens for this event to prefill its input; until then only the scroll happens, and only if `#ask` exists.
    window.dispatchEvent(new CustomEvent("quiz-ask", { detail: { question: askQuestion(look.lookName, look.services.map((s) => s.name)) } }));
    scrollToId("ask", reduce);
  };

  return (
    <div>
      {/* Persistent text for screen readers; the heading below also receives focus. */}
      <p className="sr-only" aria-live="polite">
        {`${quiz.result.label}: ${look.lookName}. ${look.services.map((s) => s.name).join(", ")}. ${quiz.result.duration}: ${formatDuration(look.totalDuration)}. ${formatPrice(look.totalPriceFrom)}.`}
      </p>
      <p className="text-center text-xs tracking-[0.2em] text-muted uppercase">— {quiz.result.label}</p>
      <h3 ref={heading} tabIndex={-1} className="mt-4 overflow-hidden pb-2 text-center font-serif text-5xl leading-[1.05] outline-none md:text-7xl">
        <motion.span className="block" initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }}>
          {look.lookName}
        </motion.span>
      </h3>
      {look.note && (
        <motion.p {...rise(0.3)} className="mx-auto mt-6 max-w-xl border-l border-gold pl-4 text-sm text-muted">
          {look.note}
        </motion.p>
      )}

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {look.services.map((s, i) => (
          <motion.li key={s.id} {...rise(0.3 + i * 0.12)} className="border border-espresso/15 bg-ivory p-5">
            <h4 className="font-serif text-2xl">{s.name}</h4>
            <p className="mt-1 text-sm text-muted">{s.description}</p>
            <p className="mt-4 flex justify-between text-sm">
              <span>{formatDuration(s.duration)}</span>
              <span>{formatPrice(s.priceFrom)}</span>
            </p>
          </motion.li>
        ))}
      </ul>

      <motion.div {...rise(0.5 + look.services.length * 0.12)} className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-espresso/20 pt-6">
        <p className="text-sm text-muted">
          {quiz.result.duration}
          <span className="block font-serif text-3xl text-espresso">{formatDuration(look.totalDuration)}</span>
        </p>
        <p className="text-sm text-muted sm:text-right">
          {quiz.result.price}
          <span className="block font-serif text-3xl text-espresso">
            <PriceCount value={look.totalPriceFrom} reduce={reduce} />
          </span>
        </p>
      </motion.div>

      <div className="mt-12 grid items-center gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xs tracking-[0.2em] text-muted uppercase">— {quiz.result.masters}</p>
          <ul className="mt-4 space-y-3">
            {look.masters.map((m) => (
              <li key={m.id}>
                <span className="font-serif text-2xl">{m.name}</span>
                <span className="block text-sm text-muted">{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="sr-only">{quiz.result.moodboard}</p>
          <ul className="grid grid-cols-3 gap-3">
            {look.moodboard.map((key, i) => (
              <motion.li
                key={key}
                initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.12, ease }}
                className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-sand"
              >
                <Photo image={moodboard[key]} sizes="(min-width: 768px) 200px, 30vw" />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button type="button" onClick={book} className="inline-flex min-h-12 w-full items-center justify-center bg-espresso px-8 text-sm text-ivory sm:w-auto">
          {quiz.result.book}
        </button>
        <button type="button" onClick={ask} className="inline-flex min-h-12 w-full items-center justify-center border border-espresso px-8 text-sm sm:w-auto">
          {quiz.result.ask}
        </button>
        <button type="button" onClick={onRestart} className="inline-flex min-h-11 items-center px-4 text-sm underline underline-offset-4">
          {quiz.result.again}
        </button>
      </div>
    </div>
  );
}

export default function QuizFlow() {
  const reduce = useReducedMotion() ?? false;
  const [step, setStep] = useState(0); // 0..3 questions, 4 = result
  const [dir, setDir] = useState(1);
  const [moved, setMoved] = useState(false); // focus moves only after the first interaction
  const [answers, setAnswers] = useState<Answers>({ areas: [] });

  const go = (delta: 1 | -1) => {
    setDir(delta);
    setMoved(true);
    setStep((s) => s + delta);
  };
  const complete = (a: Answers): a is Required<Answers> => !!a.occasion && !!a.style && !!a.timeLimit && a.areas.length > 0;

  const done = step === steps.length && complete(answers);
  const current = steps[Math.min(step, steps.length - 1)];
  const single = current.key === "areas" ? undefined : answers[current.key];
  const values: Value[] = current.key === "areas" ? answers.areas : single === undefined ? [] : [single];
  const slide = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 48 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -48 }),
  };

  return (
    <div className="min-h-[60rem] sm:min-h-[34rem]">
      <div className="h-px bg-espresso/15" aria-hidden>
        <motion.div
          className="h-px origin-left bg-gold"
          initial={false}
          animate={{ scaleX: done ? 1 : (step + 1) / 5 }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease }}
        />
      </div>
      <div className="mt-4 flex min-h-11 items-center justify-between text-sm text-muted">
        {step > 0 ? (
          <button type="button" onClick={() => go(-1)} className="-ml-2 inline-flex min-h-11 items-center px-2 underline underline-offset-4">
            ← {quiz.back}
          </button>
        ) : (
          <span />
        )}
        {!done && <span>{quiz.step(step + 1)}</span>}
      </div>

      <div className="mt-6 md:mt-10">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={done ? "result" : step}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease }}
          >
            {done ? (
              <Result
                answers={answers}
                reduce={reduce}
                focusHeading={moved}
                onRestart={() => {
                  setAnswers({ areas: [] });
                  setDir(-1);
                  setStep(0);
                }}
              />
            ) : (
              <StepView
                step={current}
                index={step}
                focusHeading={moved}
                values={values}
                onChange={(v) => setAnswers((a) => ({ ...a, [current.key]: current.multi ? v : v[0] }) as Answers)}
                onAdvance={() => go(1)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
