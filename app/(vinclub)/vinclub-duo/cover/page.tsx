"use client";
import { PointsScene } from "./points-scene";
import "./cover.css";
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";

export default function DuoCover(){return <main className="dark duo-card-only bg-background text-foreground"><PointsScene/><footer className="duo-card-indicator"><HomeIndicatorBar className="mx-auto" /></footer></main>;}
