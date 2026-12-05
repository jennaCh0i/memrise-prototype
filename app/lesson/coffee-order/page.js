"use client";
import LessonDetail from "@/components/LessonDetail";
import { lessonBySlug } from "@/lib/content";

// Lesson / 02 · Situation detail — coffee order (today). Scene 2 is the hand-built flow; the rest use the shared scene player.
export default function SituationDetail() {
  return <LessonDetail lesson={lessonBySlug("coffee-order")} back="/lesson/coffee-order/make-it-yours" />;
}
