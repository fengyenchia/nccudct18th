"use client";

import { useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
// Artist-provided Canvas renderer, preserved independently of React rendering.
import { startLanding } from "./landing-motion";
import "./landing.css";

function LandingIntro() {
  return (
    <>
      <div className="ifs-background bg-home-background" aria-hidden="true">
        <div className="ifs-design-texture" data-node-id="419:454">
          <video
            className="ifs-background-video"
            src="/landing/background/landing-background.webm"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        </div>
      </div>
      <div
        className="ifs-stage"
        role="region"
        aria-label="上下捲動探索字體成形"
      >
        <div className="ifs-world">
          <div className="ifs-noise" aria-hidden="true" />
          <div className="ifs-word" aria-hidden="true">
            <canvas
              className="ifs-word-particles"
              data-node-id="608:87071"
              width={1440}
              height={844}
            />
          </div>
        </div>
      </div>
      <section id="manifesto" className="ifs-manifesto text-section-title" aria-label="策展理念">
        <blockquote className="ifs-manifesto-copy">
          <p className="ifs-manifesto-paragraph">
            我們從「介面」（Interface）出發，重新思考人與世界的關係。介面讓彼此相連，也劃出界線。
          </p>
          <p className="ifs-manifesto-paragraph">
            《INTER//FACE》以「//」象徵連結與區隔並存。每一次搜尋、滑動與選擇，都有一些鮮少被察覺的規則，悄悄形塑我們的行動。
          </p>
          <p className="ifs-manifesto-paragraph">
            五件作品從不同視角出發，邀請觀眾在互動中察覺這些規則，想像與世界相處的其他可能。
          </p>
        </blockquote>
      </section>
      <button
        className="ifs-scroll-cue text-brand-secondary"
        type="button"
        aria-label="向下捲動"
        hidden
      >
        <svg
          aria-hidden="true"
          width="26"
          height="28"
          viewBox="0 0 26 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 4L13 14L23 4" />
          <path d="M3 13L13 23L23 13" />
        </svg>
      </button>
    </>
  );
}

export default function Landing() {
  useEffect(() => startLanding(), []);
  return (
    <div id="inter-face-signal">
      <LandingIntro />
      <div className="ifs-info-frame" id="info">
        <div className="ifs-info-page">
          <div className="ifs-info-header">
            <Header overlay={false} />
          </div>
          <div className="ifs-details">
            <section
              id="works"
              className="ifs-venue bg-background"
              aria-label="3D 展場圖"
            >
              <p>3D 展場圖</p>
            </section>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
