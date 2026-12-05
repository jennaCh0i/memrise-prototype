"use client";
import { useParams } from "next/navigation";
import { ScenePlayer } from "@/components/scene";
import { lessonBySlug } from "@/lib/content";

export default function ScenePage() {
  const { slug, n } = useParams();
  return <ScenePlayer lesson={lessonBySlug(slug)} n={parseInt(n, 10)} />;
}
