
"use client";

import { useState } from "react";
import {
  lessons,
  bossQuiz,
  projectDay7,
  type QuizQuestion,
} from "@/data/lessons";

type DayLessonsProps = {
  day: number;
};

export default function DayLessons({ day }: DayLessonsProps) {
  const lesson = lessons[day];

  const questions: QuizQuestion[] =
    day === 6 ? bossQuiz.questions : lesson?.quiz ?? [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [quizFinished, setQuizFinished] = useState(false);

  const isBossQuiz = day === 6;
  const question = questions[currentQuestion];

  function checkAnswer() {
    if (selectedAnswer === null || submitted || !question) return;

    setSubmitted(true);

    if (selectedAnswer === question.answer) {
      setScore((previous) => previous + 1);
    } else if (isBossQuiz) {
      setHearts((previous) => Math.max(0, previous - 1));
    }
  }

  function nextQuestion() {
    if (isBossQuiz && selectedAnswer !== question.answer && hearts <= 1) {
      setQuizFinished(true);
      return;
    }

    if (currentQuestion + 1 >= questions.length) {
      setQuizFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer(null);
    setSubmitted(false);
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setSubmitted(false);
    setScore(0);
    setHearts(3);
    setQuizFinished(false);
  }

  const percentage =
    questions.length > 0
      ? Math.round((score / questions.length) * 100)
      : 0;

  if (day === 6) {
    return (
      <main className="space-y-8 text-white">
        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Day 6 · Boss Challenge
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            {bossQuiz.title}
          </h1>

          <p className="mt-3 text-gray-300">
            Test your spreadsheet knowledge from Days 2–5.
            Read each question carefully and choose the best answer.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="rounded-xl bg-[#202d46] p-4">
              <p className="text-sm text-gray-400">Time guide</p>
              <p className="mt-1 text-xl font-bold">
                {bossQuiz.durationMinutes} min
              </p>
            </div>

            <div className="rounded-xl bg-[#202d46] p-4">
              <p className="text-sm text-gray-400">Questions</p>
              <p className="mt-1 text-xl font-bold">
                {bossQuiz.totalQuestions}
              </p>
            </div>

            <div className="rounded-xl bg-[#202d46] p-4">
              <p className="text-sm text-gray-400">Hearts left</p>
              <p className="mt-1 text-xl font-bold text-red-400">
                {"❤️".repeat(hearts)}
                {"♡".repeat(3 - hearts)}
              </p>
            </div>

            <div className="rounded-xl bg-[#202d46] p-4">
              <p className="text-sm text-gray-400">Maximum XP</p>
              <p className="mt-1 text-xl font-bold text-yellow-400">
                {bossQuiz.maxXP} XP
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <h2 className="text-lg font-bold">Topics covered</h2>

          <div className="mt-4 space-y-2">
            {bossQuiz.sections.map((section, index) => (
              <div
                key={section}
                className="rounded-lg bg-[#202d46] p-3 text-sm text-gray-200"
              >
                <span className="mr-2 text-cyan-400">
                  {index + 1}.
                </span>
                {section}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          {quizFinished ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold">Challenge complete!</h2>

              <p className="mt-4 text-4xl font-bold text-cyan-400">
                {score}/{questions.length}
              </p>

              <p className="mt-2 text-gray-300">
                Your score: {percentage}%
              </p>

              <p className="mt-3 text-lg font-semibold">
                {percentage >= bossQuiz.passPercentage
                  ? "You passed the boss quiz!"
                  : "You did not reach the passing score. Try again!"}
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Passing score: {bossQuiz.passPercentage}%
              </p>

              <button
                onClick={restartQuiz}
                className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-cyan-400">
                  Question {currentQuestion + 1} of {questions.length}
                </p>

                <p className="text-sm text-gray-400">
                  Score: {score}
                </p>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-700">
                <div
                  className="h-full rounded-full bg-cyan-400"
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h2 className="mt-6 text-xl font-bold">
                {question?.question}
              </h2>

              <div className="mt-5 space-y-3">
                {question?.options.map((option, index) => {
                  const isCorrect = index === question.answer;
                  const isSelected = selectedAnswer === index;

                  let optionStyle =
                    "border-white/10 bg-[#202d46] hover:border-cyan-400";

                  if (submitted && isCorrect) {
                    optionStyle =
                      "border-green-400 bg-green-900/30";
                  } else if (submitted && isSelected && !isCorrect) {
                    optionStyle =
                      "border-red-400 bg-red-900/30";
                  } else if (isSelected) {
                    optionStyle =
                      "border-cyan-400 bg-cyan-900/30";
                  }

                  return (
                    <button
                      key={option}
                      disabled={submitted}
                      onClick={() => setSelectedAnswer(index)}
                      className={`w-full rounded-xl border p-4 text-left text-sm transition ${optionStyle}`}
                    >
                      <span className="mr-3 font-bold text-cyan-400">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-5 rounded-xl bg-[#202d46] p-4">
                  <p
                    className={`font-semibold ${
                      selectedAnswer === question?.answer
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {selectedAnswer === question?.answer
                      ? "Correct answer!"
                      : "Not quite. Review the explanation."}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    {question?.explanation}
                  </p>
                </div>
              )}

              {!submitted ? (
                <button
                  onClick={checkAnswer}
                  disabled={selectedAnswer === null}
                  className="mt-6 w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Submit answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="mt-6 w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
                >
                  {currentQuestion + 1 === questions.length ||
                  (isBossQuiz &&
                    selectedAnswer !== question?.answer &&
                    hearts <= 1)
                    ? "View result"
                    : "Next question"}
                </button>
              )}
            </>
          )}
        </section>
      </main>
    );
  }

  if (day === 7) {
    return (
      <main className="space-y-6 text-white">
        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Day 7 · Practical Project
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            {projectDay7.title}
          </h1>

          <p className="mt-3 leading-7 text-gray-300">
            {projectDay7.story}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-lg bg-[#202d46] px-4 py-2 text-sm">
              Duration: {projectDay7.duration}
            </span>
            <span className="rounded-lg bg-[#202d46] px-4 py-2 text-sm text-yellow-400">
              Up to {projectDay7.maxXP} XP
            </span>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <h2 className="text-xl font-bold">Project requirements</h2>

          <ul className="mt-4 space-y-3">
            {projectDay7.requirements.map((item, index) => (
              <li key={item} className="flex gap-3 text-gray-300">
                <span className="font-bold text-cyan-400">
                  {index + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <h2 className="text-xl font-bold">Project steps</h2>

          <div className="mt-5 space-y-4">
            {projectDay7.steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-xl bg-[#202d46] p-4"
              >
                <p className="font-semibold text-cyan-400">
                  Step {index + 1}: {step.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-300">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <h2 className="text-xl font-bold">What you must submit</h2>

          <ul className="mt-4 space-y-3">
            {projectDay7.deliverables.map((item) => (
              <li key={item} className="flex gap-3 text-gray-300">
                <span className="text-green-400">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
          <h2 className="text-xl font-bold">Project evaluation</h2>

          <div className="mt-4 space-y-4">
            {projectDay7.rubric.map((item) => (
              <div key={item.category}>
                <div className="flex justify-between gap-3">
                  <span className="font-medium">{item.category}</span>
                  <span className="font-semibold text-cyan-400">
                    {item.points} points
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-6">
          <h2 className="font-bold text-yellow-400">Stretch goal · +{projectDay7.stretchXP} XP</h2>
          <p className="mt-2 text-sm leading-6 text-gray-300">
            {projectDay7.stretchGoal}
          </p>
        </section>
      </main>
    );
  }

  if (!lesson) {
    return (
      <div className="rounded-xl bg-[#151f35] p-6 text-white">
        <h2 className="text-xl font-bold">Lesson not available</h2>
        <p className="mt-2 text-gray-400">
          There is no detailed lesson content for Day {day} yet.
        </p>
      </div>
    );
  }

  return (
    <main className="space-y-6 text-white">
      <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Day {day} · Learning lesson
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          {lesson.title}
        </h1>

        <p className="mt-4 leading-7 text-gray-300">
          {lesson.introduction}
        </p>

        <p className="mt-4 text-sm text-gray-400">
          Read each slide, understand the examples, practise the skills
          and complete the knowledge check.
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Learning slides</h2>

        {lesson.slides.map((slide, index) => (
          <article
            key={slide.title}
            className="rounded-2xl border border-white/10 bg-[#151f35] p-6"
          >
            <p className="text-sm font-semibold text-cyan-400">
              SLIDE {index + 1} OF {lesson.slides.length}
            </p>

            <h3 className="mt-2 text-xl font-bold">
              {slide.title}
            </h3>

            <div className="mt-5 space-y-4">
              {slide.topics.map((topic) => (
                <div
                  key={topic.heading}
                  className="rounded-xl bg-[#202d46] p-4"
                >
                  <h4 className="font-semibold text-white">
                    {topic.heading}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    {topic.explanation}
                  </p>

                  <div className="mt-3 rounded-lg border-l-2 border-cyan-400 bg-[#151f35] p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-cyan-400">
                      Example
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-300">
                      {topic.example}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
        <h2 className="text-xl font-bold">Guided practice</h2>

        <div className="mt-4 space-y-3">
          {lesson.practice.map((item, index) => (
            <div key={item} className="flex gap-3 text-gray-300">
              <span className="font-bold text-cyan-400">
                {index + 1}.
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-400">
          Your practical task
        </p>

        <p className="mt-3 leading-7 text-gray-200">
          {lesson.task}
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
        <h2 className="text-xl font-bold">Reflection</h2>

        <p className="mt-3 leading-7 text-gray-300">
          {lesson.reflection}
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#151f35] p-6">
        <h2 className="text-2xl font-bold">Knowledge check</h2>

        <p className="mt-2 text-sm text-gray-400">
          Answer all five questions and read the explanation after each answer.
        </p>

        {quizFinished ? (
          <div className="mt-6 text-center">
            <h3 className="text-xl font-bold">Quiz completed!</h3>
            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {score}/{questions.length}
            </p>
            <p className="mt-2 text-gray-300">
              You answered {score} questions correctly.
            </p>
            <button
              onClick={restartQuiz}
              className="mt-5 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <div className="mt-5 flex justify-between text-sm text-gray-400">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              {question?.question}
            </h3>

            <div className="mt-4 space-y-3">
              {question?.options.map((option, index) => {
                const isCorrect = index === question.answer;
                const isSelected = selectedAnswer === index;

                let style =
                  "border-white/10 bg-[#202d46] hover:border-cyan-400";

                if (submitted && isCorrect) {
                  style = "border-green-400 bg-green-900/30";
                } else if (submitted && isSelected) {
                  style = "border-red-400 bg-red-900/30";
                } else if (isSelected) {
                  style = "border-cyan-400 bg-cyan-900/30";
                }

                return (
                  <button
                    key={option}
                    disabled={submitted}
                    onClick={() => setSelectedAnswer(index)}
                    className={`w-full rounded-xl border p-4 text-left text-sm ${style}`}
                  >
                    <span className="mr-3 font-bold text-cyan-400">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="mt-5 rounded-xl bg-[#202d46] p-4">
                <p
                  className={`font-semibold ${
                    selectedAnswer === question?.answer
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {selectedAnswer === question?.answer
                    ? "Correct answer!"
                    : "Incorrect answer"}
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-300">
                  {question?.explanation}
                </p>
              </div>
            )}

            {!submitted ? (
              <button
                onClick={checkAnswer}
                disabled={selectedAnswer === null}
                className="mt-6 w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 disabled:opacity-40"
              >
                Check answer
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="mt-6 w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
              >
                {currentQuestion + 1 === questions.length
                  ? "View result"
                  : "Next question"}
              </button>
            )}
          </>
        )}
      </section>
    </main>
  );
}

