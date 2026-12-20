'use client';

import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DOT_RADIUS, DOT_VIEWBOX, DOTS } from './footer-dot-matrix-data';

/**
 * Footer 最底部的 interface 點陣字標
 * 移植自交付檔 INTERFACE-Footer-Interaction.html（v47 觸發節奏），參數與原型一致：
 * - 滑鼠掃過：找出游標 30 單位內最近的點，立即消失，約 422ms 後開始淡回，總長 620ms
 * - 間歇閃動：點陣在畫面內時，每 1.5–3.3 秒隨機讓同一列相鄰的 2–4 個點閃一次
 * - 只在寬度 ≥ 1025px、且沒有開「減少動態效果」時啟用；觸控不觸發
 * - 點擊整個點陣字標回到首頁（landing page）；已在首頁時直接回到頁面頂端
 */

// ---- 原型參數 ----
const ENABLED_QUERY = '(min-width:1025px) and (prefers-reduced-motion:no-preference)';
const FLASH_DURATION = 620; // 消失到完全淡回的總長（ms）
const FLASH_HOLD = 0.68; // 前 68%（約 422ms）保持消失，之後 ease-out 淡回
const POINTER_THROTTLE = 28; // 滑鼠事件節流（ms）
const POINTER_RADIUS = 30; // 游標找點的範圍（SVG 座標單位）
const MAX_TRAIL = 16; // 同時在動畫中的點最多幾個
const IDLE_BEFORE_FLICKER = 900; // 滑鼠停止多久後才允許間歇閃動（ms）
const FLICKER_MIN = 1500; // 間歇閃動的間隔：1500–3300ms
const FLICKER_RANGE = 1800;

const [VIEW_X, VIEW_Y, VIEW_W, VIEW_H] = DOT_VIEWBOX.split(' ').map(Number);

type Dot = { x: number; y: number; index: number };

// 只取圓心在可視範圍內的點（與原型相同，被裁切的點不參與互動）
const DOT_LIST: Dot[] = [];
for (let i = 0; i < DOTS.length; i += 2) {
  const x = DOTS[i];
  const y = DOTS[i + 1];
  if (x >= VIEW_X && x < VIEW_X + VIEW_W && y < VIEW_Y + VIEW_H) {
    DOT_LIST.push({ x, y, index: i / 2 });
  }
}
DOT_LIST.sort((a, b) => Math.round(a.y) - Math.round(b.y) || a.x - b.x);

// 找出同一列連續相鄰的 2、3、4 個點，作為間歇閃動的起點
const RUNS: number[][] = [[], [], []];
{
  let consecutive = 0;
  DOT_LIST.forEach(({ x, y }, i) => {
    const prev = DOT_LIST[i - 1];
    consecutive = prev && Math.abs(prev.y - y) < 1 && x - prev.x < 14 ? consecutive + 1 : 1;
    for (let size = 2; size <= 4 && size <= consecutive; size++) RUNS[size - 2].push(i + 1 - size);
  });
}

export default function FooterDotMatrix() {
  const wrapperRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const svgRef = useRef<SVGSVGElement>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const svg = svgRef.current;
    if (!wrapper || !svg) return;

    const enabled = window.matchMedia(ENABLED_QUERY);
    const trail = new Map<SVGCircleElement, Animation>();
    let last: { dot: Dot; time: number } | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;

    function flash(dot: Dot) {
      const circle = circleRefs.current[dot.index];
      if (!circle) return;
      const oldest = trail.has(circle)
        ? circle
        : trail.size >= MAX_TRAIL
          ? trail.keys().next().value
          : null;
      if (oldest) {
        trail.get(oldest)?.cancel();
        trail.delete(oldest);
      }
      const animation = circle.animate(
        [{ opacity: 0 }, { opacity: 0, offset: FLASH_HOLD, easing: 'ease-out' }, { opacity: 1 }],
        FLASH_DURATION,
      );
      trail.set(circle, animation);
      animation.onfinish = () => {
        if (trail.get(circle) === animation) trail.delete(circle);
      };
    }

    function clear() {
      for (const animation of trail.values()) animation.cancel();
      trail.clear();
      last = null;
    }

    function onPointerMove(event: PointerEvent) {
      if (!enabled.matches || event.pointerType === 'touch') return;
      const now = performance.now();
      if (last && now - last.time < POINTER_THROTTLE) return;
      const rect = svg!.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = VIEW_X + ((event.clientX - rect.left) * VIEW_W) / rect.width;
      const y = VIEW_Y + ((event.clientY - rect.top) * VIEW_H) / rect.height;
      let nearest: Dot | null = null;
      let limit = POINTER_RADIUS ** 2;
      for (const dot of DOT_LIST) {
        const d = (dot.x - x) ** 2 + (dot.y - y) ** 2;
        if (d < limit) {
          limit = d;
          nearest = dot;
        }
      }
      if (!nearest || (last && now - last.time < FLASH_DURATION && nearest === last.dot)) return;
      last = { dot: nearest, time: now };
      flash(nearest);
    }

    function schedule() {
      clearTimeout(timer);
      if (!enabled.matches || document.hidden || !visible) {
        clear();
        return;
      }
      timer = setTimeout(() => {
        if (!last || performance.now() - last.time > IDLE_BEFORE_FLICKER) {
          const size = 2 + Math.floor(Math.random() * 3);
          const starts = RUNS[size - 2];
          if (starts.length) {
            const start = starts[Math.floor(Math.random() * starts.length)];
            for (let i = 0; i < size; i++) flash(DOT_LIST[start + i]);
          }
        }
        schedule();
      }, FLICKER_MIN + Math.random() * FLICKER_RANGE);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(wrapper);
    wrapper.addEventListener('pointermove', onPointerMove);
    enabled.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);

    return () => {
      clearTimeout(timer);
      clear();
      observer.disconnect();
      wrapper.removeEventListener('pointermove', onPointerMove);
      enabled.removeEventListener('change', schedule);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);

  const circles = [];
  for (let i = 0; i < DOTS.length; i += 2) {
    const index = i / 2;
    circles.push(
      <circle
        key={index}
        ref={(el) => {
          circleRefs.current[index] = el;
        }}
        cx={DOTS[i]}
        cy={DOTS[i + 1]}
        r={DOT_RADIUS}
      />,
    );
  }

  // 已在首頁時，Link 不會重新導向，改為直接捲回頁面頂端（與原型 jumpTo 相同用 instant）
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  return (
    // 點的顏色：color/white（text-white），SVG 以 currentColor 填色
    <Link
      ref={wrapperRef}
      href="/"
      onClick={handleClick}
      aria-label="INTER//FACE 回到首頁"
      className="block overflow-hidden text-white"
    >
      <svg
        ref={svgRef}
        viewBox={DOT_VIEWBOX}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className="block h-auto w-full overflow-hidden"
      >
        {circles}
      </svg>
    </Link>
  );
}