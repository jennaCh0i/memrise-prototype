"use client";
import { useParams } from "next/navigation";
import { ScenePlayer } from "@/components/scene";
import { lessonBySlug } from "@/lib/content";

// Coffee order scenes 1, 3, 4, 5 (scene 2 has its own hand-built flow at /lesson/coffee-order/scene-2)
export default function CoffeeScene() {
  const { n } = useParams();
  return <ScenePlayer lesson={lessonBySlug("coffee-order")} n={parseInt(n, 10)} />;
}
