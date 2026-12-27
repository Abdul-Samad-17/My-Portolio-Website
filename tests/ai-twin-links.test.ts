import test from "node:test";
import assert from "node:assert/strict";

import { caseStudies, getCaseStudyPath } from "@/data/case-studies";
import { appendContextualLinks, findMatchingCaseStudies } from "@/lib/ai-twin";

const SCHEDULE_QUESTION =
  "what does abdul know about learned schedule aware pipelines for data centers?";

test("exact schedule-aware question with tool slug links only schedule-aware-cc", () => {
  const result = appendContextualLinks(
    SCHEDULE_QUESTION,
    "Abdul co-authored a study measuring schedule knowledge versus learning.",
    ["schedule-aware-cc"]
  );

  assert.ok(result.includes("/work/schedule-aware-cc"), `expected schedule-aware-cc link, got: ${result}`);
  assert.ok(
    !result.includes("/work/content-refresh-pipeline"),
    `must not link content-refresh-pipeline, got: ${result}`
  );
});

test("exact schedule-aware question without tool slug links only schedule-aware-cc", () => {
  const result = appendContextualLinks(
    SCHEDULE_QUESTION,
    "Abdul co-authored a study measuring schedule knowledge versus learning."
  );

  assert.ok(result.includes("/work/schedule-aware-cc"), `expected schedule-aware-cc link, got: ${result}`);
  assert.ok(
    !result.includes("/work/content-refresh-pipeline"),
    `must not link content-refresh-pipeline, got: ${result}`
  );
});

test("already linked /work/<slug> in answer prevents appending any extra case-study link", () => {
  const answer = "See [the study](/work/schedule-aware-cc) for details.";
  const result = appendContextualLinks(SCHEDULE_QUESTION, answer, ["content-refresh-pipeline"]);

  assert.equal(result, answer);
});

test("opened tool slugs take precedence and cap at 2 links", () => {
  const result = appendContextualLinks(
    "compare these systems",
    "Here is a comparison.",
    ["schedule-aware-cc", "assistive-navigation", "daftar"]
  );

  assert.ok(result.includes("/work/schedule-aware-cc"));
  assert.ok(result.includes("/work/assistive-navigation"));
  assert.ok(!result.includes("/work/daftar"));
});

test("tell me about your Python work adds no case study link", () => {
  const result = appendContextualLinks(
    "tell me about your Python work",
    "Abdul uses Python across ML pipelines, networking simulations, and robotics."
  );

  assert.ok(!result.includes("/work/"), `expected no case-study link, got: ${result}`);
});

test("pipelines alone adds no case study link", () => {
  assert.deepEqual(findMatchingCaseStudies("pipelines"), []);
  const result = appendContextualLinks("pipelines", "Abdul has worked on several pipelines.");
  assert.ok(!result.includes("/work/"), `expected no case-study link, got: ${result}`);
});

test("each case study title resolves to its own link", () => {
  for (const study of caseStudies) {
    const result = appendContextualLinks(study.title, "Here is an overview.");
    assert.ok(
      result.includes(getCaseStudyPath(study.slug)),
      `expected "${study.title}" to link to ${getCaseStudyPath(study.slug)}, got: ${result}`
    );
  }
});
