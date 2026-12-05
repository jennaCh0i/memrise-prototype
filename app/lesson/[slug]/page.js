"use client";
import { useParams } from "next/navigation";
import LessonDetail from "@/components/LessonDetail";
import { lessonBySlug } from "@/lib/content";

export default function LessonPage() {
  const { slug } = useParams();
  return <LessonDetail lesson={lessonBySlug(slug)} />;
}
