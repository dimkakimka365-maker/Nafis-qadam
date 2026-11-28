import React, { useState, useEffect, useRef, useMemo, useId } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Undo2,
  Trash2,
  Download,
  PaintBucket,
  Paintbrush,
  Eraser,
  Sparkles,
  Check,
  ArrowRight,
  LayoutGrid,
  ShieldCheck,
  PenTool,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../../types';
import {
  COLORING_CATEGORIES,
  COLORING_PALETTE,
  COLORING_TEMPLATES,
  ColoringCategoryId,
  ColoringTemplate,
  ColorSwatch,
  SvgShapeElement,
} from '../../data/coloringData';
import { soundFx, speakUzbek, stopSpeech } from '../../utils/audio';
import { playAchievementVoice } from '../../utils/encouragementAudio';
import { recordTopicAttempt } from '../../utils/learningAnalytics';

interface ColoringGameProps {
  onEarnStars: (stars: number) => void;
  onBack: () => void;
  userProfile?: UserProfile | null;
  onAwardGift?: () => void;
  isDualPlayer?: boolean;
}

interface BrushStroke {
  id: string;
  color: string;
  size: number;
  points: Array<{ x: number; y: number }>;
  clipRegionId?: string | null;
  touchedRegionIds?: string[];
}

interface TemplateArtworkState {
  fills: Record<string, string>;
  strokes: BrushStroke[];
}

interface StoredColoringProgress {
  activeTemplateId: string;
  artworks: Record<string, TemplateArtworkState>;
  rewardedIds: string[];
}

type ToolMode = 'brush' | 'fill' | 'eraser';

type HistorySnapshot = TemplateArtworkState;

const STORAGE_KEY_PREFIX = 'nafas_coloring_game_v1_';

const BRUSH_SIZES = [
  { id: 'sm', label: 'Kichik', size: 10 },
  { id: 'md', label: "O'rta", size: 18 },
  { id: 'lg', label: 'Katta', size: 30 },
];

function renderSvgShape(
  shape: SvgShapeElement,
  props: React.SVGProps<SVGElement>
): React.ReactElement {
  switch (shape.type) {
    case 'path':
      return <path d={shape.d} {...(props as React.SVGProps<SVGPathElement>)} />;
    case 'rect':
      return (
        <rect
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={shape.rx}
          {...(props as React.SVGProps<SVGRectElement>)}
        />
      );
    case 'circle':
      return (
        <circle
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          {...(props as React.SVGProps<SVGCircleElement>)}
        />
      );
    case 'ellipse':
      return (
        <ellipse
          cx={shape.cx}
          cy={shape.cy}
          rx={shape.rx}
          ry={shape.ry}
          {...(props as React.SVGProps<SVGEllipseElement>)}
        />
      );
    case 'polygon':
      return <polygon points={shape.points} {...(props as React.SVGProps<SVGPolygonElement>)} />;
  }
}

/**
 * Smooth quadratic Bezier SVG path so hand-drawn coloring strokes feel velvety,
 * just like writing with a marker on paper.
 */
function pointsToSmoothPathD(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    const p = points[0];
    return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x + 0.2).toFixed(1)} ${(p.y + 0.2).toFixed(1)}`;
  }
  if (points.length === 2) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)} L ${points[1].x.toFixed(1)} ${points[1].y.toFixed(1)}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function formatOrder(order: number): string {
  return order < 10 ? `0${order}` : String(order);
}

export const ColoringGame: React.FC<ColoringGameProps> = ({
  onEarnStars,
  onBack,
  userProfile,
  onAwardGift,
  isDualPlayer = false,
}) => {
  const instanceId = useId().replace(/:/g, '');
  const storageKey = `${STORAGE_KEY_PREFIX}${userProfile?.id || 'default'}`;

  const [savedState, setSavedState] = useState<StoredColoringProgress>(() => {
    if (!isDualPlayer) {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as StoredColoringProgress;
          if (parsed && typeof parsed.activeTemplateId === 'string') {
            return {
              activeTemplateId: parsed.activeTemplateId,
              artworks: parsed.artworks || {},
              rewardedIds: Array.isArray(parsed.rewardedIds) ? parsed.rewardedIds : [],
            };
          }
        }
      } catch {
        // Ignore malformed storage
      }
    }
    return {
      activeTemplateId: COLORING_TEMPLATES[0].id,
      artworks: {},
      rewardedIds: [],
    };
  });

  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch>(COLORING_PALETTE[0]);
  // Hand-coloring (brush) is the default mode, just like writing!
  const [tool, setTool] = useState<ToolMode>('brush');
  const [brushSize, setBrushSize] = useState<number>(18);
  const [keepInsideLines, setKeepInsideLines] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<ColoringCategoryId | 'all'>('all');
  const [viewMode, setViewMode] = useState<'studio' | 'catalog'>('studio');
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<HistorySnapshot[]>([]);
  const [activeStroke, setActiveStroke] = useState<BrushStroke | null>(null);
  const [celebrationBanner, setCelebrationBanner] = useState<{
    title: string;
    gotGift: boolean;
    alreadyRewarded: boolean;
  } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);

  const orderedTemplates = useMemo(
    () => [...COLORING_TEMPLATES].sort((a, b) => a.order - b.order),
    []
  );

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'all') return orderedTemplates;
    return orderedTemplates.filter((t) => t.categoryId === selectedCategory);
  }, [orderedTemplates, selectedCategory]);

  const activeTemplate: ColoringTemplate = useMemo(
    () =>
      orderedTemplates.find((t) => t.id === savedState.activeTemplateId) ||
      orderedTemplates[0],
    [orderedTemplates, savedState.activeTemplateId]
  );

  const activeOrderIndex = useMemo(
    () => orderedTemplates.findIndex((t) => t.id === activeTemplate.id),
    [orderedTemplates, activeTemplate.id]
  );

  const currentArtwork: TemplateArtworkState = useMemo(
    () =>
      savedState.artworks[activeTemplate.id] || {
        fills: {},
        strokes: [],
      },
    [savedState.artworks, activeTemplate.id]
  );

  // Track regions colored either by hand brush strokes OR by fill bucket
  const coloredRegionSet = useMemo(() => {
    const set = new Set<string>();
    activeTemplate.regions.forEach((r) => {
      const c = currentArtwork.fills[r.id];
      if (c && c.toUpperCase() !== '#FFFFFF') {
        set.add(r.id);
      }
    });
    currentArtwork.strokes.forEach((s) => {
      if (s.color.toUpperCase() === '#FFFFFF') return;
      if (s.clipRegionId) set.add(s.clipRegionId);
      s.touchedRegionIds?.forEach((rid) => set.add(rid));
    });
    return set;
  }, [activeTemplate.regions, currentArtwork.fills, currentArtwork.strokes]);

  const coloredRegionsCount = coloredRegionSet.size;
  const totalRegionsCount = activeTemplate.regions.length;
  const handStrokeCount = currentArtwork.strokes.filter(
    (s) => s.color.toUpperCase() !== '#FFFFFF'
  ).length;

  const completionPct = useMemo(() => {
    if (totalRegionsCount === 0) return 0;
    const regionPct = Math.round((coloredRegionsCount / totalRegionsCount) * 100);
    if (regionPct === 0 && handStrokeCount > 0) {
      return Math.min(25, handStrokeCount * 6);
    }
    return regionPct;
  }, [coloredRegionsCount, totalRegionsCount, handStrokeCount]);

  useEffect(() => {
    if (isDualPlayer) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedState));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedState, storageKey, isDualPlayer]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const pushUndo = (snapshot: TemplateArtworkState) => {
    setUndoStack((prev) => [
      ...prev.slice(-24),
      {
        fills: { ...snapshot.fills },
        strokes: snapshot.strokes.map((s) => ({
          ...s,
          points: [...s.points],
          touchedRegionIds: s.touchedRegionIds ? [...s.touchedRegionIds] : [],
        })),
      },
    ]);
  };

  const updateCurrentArtwork = (
    updater: (prev: TemplateArtworkState) => TemplateArtworkState,
    recordUndo = true
  ) => {
    if (recordUndo) {
      pushUndo(currentArtwork);
    }
    setSavedState((prev) => {
      const existing = prev.artworks[activeTemplate.id] || { fills: {}, strokes: [] };
      return {
        ...prev,
        artworks: {
          ...prev.artworks,
          [activeTemplate.id]: updater(existing),
        },
      };
    });
  };

  const triggerCompletionReward = (template: ColoringTemplate) => {
    const alreadyRewarded = savedState.rewardedIds.includes(template.id);
    const nextCompletedTotal = alreadyRewarded
      ? savedState.rewardedIds.length
      : savedState.rewardedIds.length + 1;
    const isGiftMilestone =
      !alreadyRewarded && (nextCompletedTotal === 1 || nextCompletedTotal % 2 === 0);

    if (!alreadyRewarded) {
      setSavedState((prev) => ({
        ...prev,
        rewardedIds: prev.rewardedIds.includes(template.id)
          ? prev.rewardedIds
          : [...prev.rewardedIds, template.id],
      }));
      onEarnStars(3);
      if (isGiftMilestone) {
        onAwardGift?.();
      }
      recordTopicAttempt('shapes', true, `Qo'l bilan bo'yash: ${template.title}`);
    }

    soundFx.playSuccess();
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
    });

    if (voiceEnabled) {
      if (isGiftMilestone) {
        speakUzbek(
          `Barakalla! ${template.title} rasmini o'z qo'lingiz bilan juda chiroyli bo'yadingiz! Yangi sovg'a va uchta yulduzcha oldingiz!`
        );
      } else if (!alreadyRewarded) {
        playAchievementVoice('game', userProfile?.firstName);
      } else {
        speakUzbek(`Ajoyib! ${template.title} rasmingiz yana ham chiroyli chiqdi!`);
      }
    }

    setCelebrationBanner({
      title: template.title,
      gotGift: isGiftMilestone,
      alreadyRewarded,
    });
  };

  const findRegionIdAtClientPoint = (clientX: number, clientY: number): string | null => {
    if (typeof document === 'undefined' || !document.elementsFromPoint) return null;
    const svgEl = svgRef.current;
    const els = document.elementsFromPoint(clientX, clientY);
    for (const el of els) {
      if (svgEl && !svgEl.contains(el)) continue;
      const regionAttr = el.getAttribute?.('data-region-id');
      if (regionAttr) return regionAttr;
    }
    return null;
  };

  const handleRegionClick = (regionId: string, regionLabel: string) => {
    if (tool === 'brush') return;

    if (tool === 'eraser') {
      if (!currentArtwork.fills[regionId]) return;
      soundFx.playClick();
      updateCurrentArtwork((prev) => {
        const nextFills = { ...prev.fills };
        delete nextFills[regionId];
        return { ...prev, fills: nextFills };
      });
      return;
    }

    // Fill bucket tool
    const nextColor = selectedSwatch.hex;
    if (currentArtwork.fills[regionId] === nextColor) return;

    soundFx.playStar();
    const nextFills = {
      ...currentArtwork.fills,
      [regionId]: nextColor,
    };

    updateCurrentArtwork((prev) => ({
      ...prev,
      fills: {
        ...prev.fills,
        [regionId]: nextColor,
      },
    }));

    const nextTouched = new Set(coloredRegionSet);
    nextTouched.add(regionId);
    if (nextTouched.size >= totalRegionsCount) {
      setTimeout(() => {
        triggerCompletionReward(activeTemplate);
      }, 220);
    }
  };

  const getSvgCoords = (clientX: number, clientY: number): { x: number; y: number } | null => {
    const svgEl = svgRef.current;
    if (!svgEl) return null;
    const rect = svgEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    const x = ((clientX - rect.left) / rect.width) * 400;
    const y = ((clientY - rect.top) / rect.height) * 320;
    return {
      x: Math.max(0, Math.min(400, x)),
      y: Math.max(0, Math.min(320, y)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (tool === 'fill') return;
    const pt = getSvgCoords(e.clientX, e.clientY);
    if (!pt) return;

    const hitRegionId = findRegionIdAtClientPoint(e.clientX, e.clientY);

    isDrawingRef.current = true;
    if (tool === 'brush') {
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    const strokeColor = tool === 'eraser' ? '#FFFFFF' : selectedSwatch.hex;
    const clipRegionId =
      tool === 'brush' && keepInsideLines && hitRegionId ? hitRegionId : null;

    setActiveStroke({
      id: `s-${Date.now()}`,
      color: strokeColor,
      size: tool === 'eraser' ? Math.max(22, brushSize) : brushSize,
      points: [pt],
      clipRegionId,
      touchedRegionIds: hitRegionId && tool === 'brush' ? [hitRegionId] : [],
    });
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawingRef.current || !activeStroke) return;
    const pt = getSvgCoords(e.clientX, e.clientY);
    if (!pt) return;

    const hitRegionId =
      tool === 'brush' && !activeStroke.clipRegionId
        ? findRegionIdAtClientPoint(e.clientX, e.clientY)
        : null;

    setActiveStroke((prev) => {
      if (!prev) return null;
      const last = prev.points[prev.points.length - 1];
      if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 1.6) {
        return prev;
      }
      const nextTouched =
        hitRegionId && !(prev.touchedRegionIds || []).includes(hitRegionId)
          ? [...(prev.touchedRegionIds || []), hitRegionId]
          : prev.touchedRegionIds;
      return {
        ...prev,
        points: [...prev.points, pt],
        touchedRegionIds: nextTouched,
      };
    });
  };

  const finishStroke = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (activeStroke && activeStroke.points.length > 0) {
      const finished = activeStroke;
      setActiveStroke(null);

      // In eraser mode, only save stroke if user actually dragged
      if (tool === 'eraser' && finished.points.length <= 2) {
        return;
      }

      soundFx.playClick();
      const nextTouched = new Set(coloredRegionSet);
      if (finished.color.toUpperCase() !== '#FFFFFF') {
        if (finished.clipRegionId) nextTouched.add(finished.clipRegionId);
        finished.touchedRegionIds?.forEach((rid) => nextTouched.add(rid));
      }

      updateCurrentArtwork((prev) => ({
        ...prev,
        strokes: [...prev.strokes, finished],
      }));

      if (
        finished.color.toUpperCase() !== '#FFFFFF' &&
        nextTouched.size >= totalRegionsCount &&
        !savedState.rewardedIds.includes(activeTemplate.id)
      ) {
        setTimeout(() => {
          triggerCompletionReward(activeTemplate);
        }, 250);
      }
    }
  };

  const handleSelectColor = (swatch: ColorSwatch) => {
    soundFx.playClick();
    setSelectedSwatch(swatch);
    if (tool === 'eraser') {
      setTool('brush');
    }
    if (voiceEnabled) {
      speakUzbek(`${swatch.name} rang`);
    }
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    soundFx.playClick();
    const lastSnapshot = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setSavedState((prev) => ({
      ...prev,
      artworks: {
        ...prev.artworks,
        [activeTemplate.id]: lastSnapshot,
      },
    }));
  };

  const handleClearCanvas = () => {
    if (
      Object.keys(currentArtwork.fills).length === 0 &&
      currentArtwork.strokes.length === 0
    ) {
      return;
    }
    soundFx.playGentleRetry();
    updateCurrentArtwork(() => ({ fills: {}, strokes: [] }));
    setCelebrationBanner(null);
  };

  const handleSelectTemplate = (tpl: ColoringTemplate) => {
    soundFx.playClick();
    setSavedState((prev) => ({ ...prev, activeTemplateId: tpl.id }));
    setUndoStack([]);
    setCelebrationBanner(null);
    setViewMode('studio');
    if (voiceEnabled) {
      speakUzbek(tpl.voiceIntro);
    }
  };

  const handlePrevTemplate = () => {
    const prevIdx =
      (activeOrderIndex - 1 + orderedTemplates.length) % orderedTemplates.length;
    handleSelectTemplate(orderedTemplates[prevIdx]);
  };

  const handleNextTemplate = () => {
    const nextIdx = (activeOrderIndex + 1) % orderedTemplates.length;
    handleSelectTemplate(orderedTemplates[nextIdx]);
  };

  const handleToggleVoice = () => {
    soundFx.playClick();
    if (voiceEnabled) {
      stopSpeech();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
      speakUzbek(activeTemplate.voiceIntro);
    }
  };

  const handleDownloadArtwork = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    soundFx.playSuccess();

    const serializer = new XMLSerializer();
    const clonedSvg = svgEl.cloneNode(true) as SVGSVGElement;
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const svgString = serializer.serializeToString(clonedSvg);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `nafis-qadam-${activeTemplate.id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const isCurrentRewarded = savedState.rewardedIds.includes(activeTemplate.id);
  const canFinishEarly =
    !celebrationBanner &&
    (coloredRegionsCount >= Math.ceil(totalRegionsCount * 0.4) || handStrokeCount >= 4);

  const renderThumbnailSvg = (tpl: ColoringTemplate, strokeWidth = 5) => {
    const art = savedState.artworks[tpl.id] || { fills: {}, strokes: [] };
    return (
      <svg viewBox="0 0 400 320" className="w-full h-full block">
        <defs>
          {tpl.regions.map((r) => (
            <clipPath key={`thumb-clip-${instanceId}-${tpl.id}-${r.id}`} id={`thumb-clip-${instanceId}-${tpl.id}-${r.id}`}>
              {renderSvgShape(r.shape, {})}
            </clipPath>
          ))}
        </defs>
        <rect x="0" y="0" width="400" height="320" fill="#FFFFFF" />
        {tpl.regions.map((r) => (
          <React.Fragment key={r.id}>
            {renderSvgShape(r.shape, {
              fill: art.fills[r.id] || '#FFFFFF',
              stroke: '#1E293B',
              strokeWidth,
            })}
          </React.Fragment>
        ))}
        {art.strokes.map((s) => (
          <path
            key={s.id}
            d={pointsToSmoothPathD(s.points)}
            fill="none"
            stroke={s.color}
            strokeWidth={s.size}
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath={s.clipRegionId ? `url(#thumb-clip-${instanceId}-${tpl.id}-${s.clipRegionId})` : undefined}
          />
        ))}
        {tpl.regions.map((r) => (
          <React.Fragment key={`thumb-ol-${r.id}`}>
            {renderSvgShape(r.shape, {
              fill: 'none',
              stroke: '#1E293B',
              strokeWidth,
            })}
          </React.Fragment>
        ))}
        {tpl.details?.map((detail, idx) => (
          <React.Fragment key={idx}>
            {renderSvgShape(detail.shape, {
              fill: detail.fill || 'none',
              stroke: detail.stroke || 'none',
              strokeWidth: detail.strokeWidth || 0,
            })}
          </React.Fragment>
        ))}
      </svg>
    );
  };

  return (
    <div className={`${isDualPlayer ? 'w-full px-1 pb-2' : 'max-w-6xl mx-auto px-3 sm:px-6 pb-12'} select-none`}>
      {/* Top Action & Orderly Stepper Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
        {!isDualPlayer && (
          <button
            onClick={() => {
              stopSpeech();
              onBack();
            }}
            className="min-h-[44px] px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-black text-sm flex items-center gap-2 shadow-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Orqaga</span>
          </button>
        )}

        {/* Orderly Sequential Stepper: <- 01 / 12 · Quvnoq Gul -> */}
        <div className="flex items-center gap-1.5 bg-white/95 p-1 rounded-2xl border border-slate-200 shadow-xs">
          <button
            onClick={handlePrevTemplate}
            aria-label="Oldingi rasm"
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="px-2.5 flex items-center gap-2 text-sm font-black text-slate-800 whitespace-nowrap">
            <span className="tabular-nums text-indigo-700">
              {formatOrder(activeTemplate.order)} / {orderedTemplates.length}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>{activeTemplate.emoji} {activeTemplate.title}</span>
            {isCurrentRewarded && (
              <span className="text-emerald-600 text-xs font-black">✓</span>
            )}
          </div>
          <button
            onClick={handleNextTemplate}
            aria-label="Keyingi rasm"
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleVoice}
            aria-label={voiceEnabled ? "Ovozni o'chirish" : 'Ovozni yoqish'}
            title={voiceEnabled ? "Ovozni o'chirish" : 'Ovozni yoqish'}
            className={`min-h-[44px] w-[44px] rounded-2xl border flex items-center justify-center cursor-pointer shrink-0 ${
              voiceEnabled
                ? 'bg-sky-50 border-sky-200 text-sky-800'
                : 'bg-slate-100 border-slate-200 text-slate-500'
            }`}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setViewMode((m) => (m === 'studio' ? 'catalog' : 'studio'));
            }}
            className={`min-h-[44px] px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0 ${
              viewMode === 'catalog'
                ? 'bg-slate-900 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {viewMode === 'catalog' ? (
              <>
                <PenTool className="w-4 h-4" />
                <span>Bo&apos;yash</span>
              </>
            ) : (
              <>
                <LayoutGrid className="w-4 h-4" />
                <span>Rasmlar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* VIEW MODE 1: ORDERLY CATEGORIZED CATALOG */}
      {viewMode === 'catalog' ? (
        <div className="bg-white rounded-[28px] border border-slate-200 shadow-lg p-4 sm:p-6 space-y-6">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <h1 className="text-lg sm:text-2xl font-black text-slate-900">
              Rasmlar
            </h1>
            <div className="text-sm font-black text-emerald-700 tabular-nums">
              {savedState.rewardedIds.length} / {orderedTemplates.length}
            </div>
          </div>

          {COLORING_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
            const groupTemplates = orderedTemplates.filter((t) => t.categoryId === cat.id);
            return (
              <section key={cat.id} className="space-y-3">
                <h2 className="text-base sm:text-lg font-black text-slate-800 flex items-center gap-2">
                  <span>{cat.emoji} {cat.title}</span>
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {groupTemplates.map((tpl) => {
                    const isDone = savedState.rewardedIds.includes(tpl.id);
                    const isActive = tpl.id === activeTemplate.id;
                    return (
                      <button
                        key={tpl.id}
                        onClick={() => handleSelectTemplate(tpl)}
                        className={`rounded-2xl p-3 border-2 text-left bg-white transition-all cursor-pointer flex flex-col gap-2 hover:-translate-y-0.5 ${
                          isActive
                            ? 'border-indigo-600 ring-2 ring-indigo-100 shadow-md'
                            : 'border-slate-200 hover:border-sky-300 shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-black">
                          <span className="tabular-nums text-indigo-700">
                            {formatOrder(tpl.order)}
                          </span>
                          {isDone && (
                            <span className="text-emerald-600 font-black">✓</span>
                          )}
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-white p-1.5 h-32">
                          {renderThumbnailSvg(tpl, 4)}
                        </div>

                        <div className="font-black text-sm text-slate-900 truncate">
                          {tpl.emoji} {tpl.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* VIEW MODE 2: ORDERLY STRIP + HAND-COLORING STUDIO */
        <div className="space-y-4">
          {/* Orderly Category Filter & Numbered Drawing Strip */}
          <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm p-3 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full">
                {COLORING_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedCategory(cat.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat.emoji} {cat.title}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs font-black text-slate-500 tabular-nums">
                {savedState.rewardedIds.length} / {orderedTemplates.length}
              </div>
            </div>

            {/* Orderly Numbered Thumbnail Row */}
            <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1">
              {filteredTemplates.map((tpl) => {
                const isActive = tpl.id === activeTemplate.id;
                const isDone = savedState.rewardedIds.includes(tpl.id);
                return (
                  <button
                    key={tpl.id}
                    onClick={() => handleSelectTemplate(tpl)}
                    className={`relative shrink-0 w-28 sm:w-32 rounded-2xl p-2 border-2 bg-white transition-all cursor-pointer flex flex-col gap-1 text-left ${
                      isActive
                        ? 'border-indigo-600 ring-2 ring-indigo-100 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-black">
                      <span className="tabular-nums text-indigo-700">{formatOrder(tpl.order)}</span>
                      {isDone && (
                        <span className="text-emerald-600 font-black">✓</span>
                      )}
                    </div>
                    <div className="h-16 w-full rounded-lg border border-slate-100 overflow-hidden bg-white">
                      {renderThumbnailSvg(tpl, 6)}
                    </div>
                    <div className="text-[11px] font-black text-slate-800 truncate">
                      {tpl.emoji} {tpl.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Studio Workspace: Paper Canvas + Tools & Palette */}
          <div className={`grid gap-4 items-start ${isDualPlayer ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 sm:gap-5'}`}>
            {/* Left/Center: Hand-Coloring Paper Sheet */}
            <div className={`${isDualPlayer ? '' : 'lg:col-span-8'} bg-white rounded-[28px] border border-slate-200 shadow-lg p-3 sm:p-5`}>
              {/* Top Canvas Controls & Progress */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3 flex-1 min-w-[140px]">
                  <div className="h-2.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 transition-all duration-300"
                      style={{ width: `${Math.max(4, completionPct)}%` }}
                    />
                  </div>
                  <span className="text-xs font-black text-slate-600 tabular-nums whitespace-nowrap">
                    {coloredRegionsCount} / {totalRegionsCount}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleUndo}
                    disabled={undoStack.length === 0}
                    aria-label="Orqaga"
                    title="Orqaga"
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Undo2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Orqaga</span>
                  </button>
                  <button
                    onClick={handleClearCanvas}
                    aria-label="Tozalash"
                    title="Tozalash"
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Tozalash</span>
                  </button>
                  <button
                    onClick={handleDownloadArtwork}
                    aria-label="Saqlash"
                    title="Saqlash"
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Saqlash</span>
                  </button>
                </div>
              </div>

              {/* Interactive Paper Sheet (Hand-Coloring Canvas under Crisp Outlines) */}
              <div className="relative rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-inner">
                <svg
                  ref={svgRef}
                  viewBox="0 0 400 320"
                  className={`w-full h-auto max-h-[480px] block touch-none ${
                    tool === 'brush'
                      ? 'cursor-crosshair'
                      : tool === 'fill'
                      ? 'cursor-pointer'
                      : 'cursor-cell'
                  }`}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={finishStroke}
                  onPointerCancel={finishStroke}
                >
                  <defs>
                    {activeTemplate.regions.map((region) => (
                      <clipPath key={`clip-${instanceId}-${region.id}`} id={`clip-${instanceId}-${region.id}`}>
                        {renderSvgShape(region.shape, {})}
                      </clipPath>
                    ))}
                  </defs>

                  {/* Pure White Paper Backdrop */}
                  <rect x="0" y="0" width="400" height="320" fill="#FFFFFF" />

                  {/* Layer 1: Base Regions (Start Uncolored #FFFFFF) */}
                  {activeTemplate.regions.map((region) => {
                    const fillColor = currentArtwork.fills[region.id] || '#FFFFFF';
                    const isHovered = tool === 'fill' && hoveredRegionId === region.id;
                    return (
                      <g
                        key={region.id}
                        data-region-id={region.id}
                        onClick={() => handleRegionClick(region.id, region.label)}
                        onPointerEnter={() => setHoveredRegionId(region.id)}
                        onPointerLeave={() =>
                          setHoveredRegionId((curr) => (curr === region.id ? null : curr))
                        }
                      >
                        {renderSvgShape(region.shape, {
                          fill: fillColor,
                          stroke: '#1E293B',
                          strokeWidth: isHovered ? 4.5 : 3.2,
                          strokeLinejoin: 'round',
                          strokeLinecap: 'round',
                          style: {
                            transition: 'fill 160ms ease',
                            opacity: isHovered ? 0.88 : 1,
                          },
                        })}
                      </g>
                    );
                  })}

                  {/* Layer 2: Smooth Hand-Drawn Brush Strokes */}
                  {currentArtwork.strokes.map((stroke) => (
                    <path
                      key={stroke.id}
                      d={pointsToSmoothPathD(stroke.points)}
                      fill="none"
                      stroke={stroke.color}
                      strokeWidth={stroke.size}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      clipPath={
                        stroke.clipRegionId ? `url(#clip-${instanceId}-${stroke.clipRegionId})` : undefined
                      }
                      pointerEvents="none"
                    />
                  ))}
                  {activeStroke && (
                    <path
                      d={pointsToSmoothPathD(activeStroke.points)}
                      fill="none"
                      stroke={activeStroke.color}
                      strokeWidth={activeStroke.size}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      clipPath={
                        activeStroke.clipRegionId
                          ? `url(#clip-${instanceId}-${activeStroke.clipRegionId})`
                          : undefined
                      }
                      pointerEvents="none"
                    />
                  )}

                  {/* Layer 3: Crisp Black Outline Re-Pass + Facial/Detail Lines on Top */}
                  {activeTemplate.regions.map((region) => (
                    <React.Fragment key={`outline-${region.id}`}>
                      {renderSvgShape(region.shape, {
                        fill: 'none',
                        stroke: '#1E293B',
                        strokeWidth: 3.2,
                        strokeLinejoin: 'round',
                        strokeLinecap: 'round',
                        pointerEvents: 'none',
                      })}
                    </React.Fragment>
                  ))}

                  {activeTemplate.details?.map((detail, idx) => (
                    <React.Fragment key={`detail-${idx}`}>
                      {renderSvgShape(detail.shape, {
                        fill: detail.fill || 'none',
                        stroke: detail.stroke || 'none',
                        strokeWidth: detail.strokeWidth || 0,
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        pointerEvents: 'none',
                      })}
                    </React.Fragment>
                  ))}
                </svg>

                {/* Celebration Overlay */}
                {celebrationBanner && (
                  <div className="absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-5 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border-2 border-emerald-300 shadow-xl flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl shrink-0">
                        {celebrationBanner.gotGift ? '🎁' : '🌟'}
                      </div>
                      <div>
                        <h3 className="font-black text-base text-slate-900">
                          Barakalla!
                        </h3>
                        {!celebrationBanner.alreadyRewarded && (
                          <p className="text-xs font-black text-emerald-700">
                            {celebrationBanner.gotGift ? '+3 ⭐ · +1 🎁' : '+3 ⭐'}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleDownloadArtwork}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-4 h-4" />
                        <span>Saqlash</span>
                      </button>
                      <button
                        onClick={handleNextTemplate}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
                      >
                        <span>Keyingi</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Hand-Coloring Completion CTA */}
              {canFinishEarly && (
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={() => triggerCompletionReward(activeTemplate)}
                    className="min-h-[44px] px-5 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm flex items-center gap-2 cursor-pointer shadow-sm whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Tayyor!</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Sidebar: Hand Brush Controls + 16-Color Palette */}
            <div className={`${isDualPlayer ? '' : 'lg:col-span-4'} space-y-4`}>
              {/* Tool Selection (Hand Brush Default!) */}
              <div className="bg-white rounded-[24px] border border-slate-200 shadow-md p-4">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setTool('brush');
                    }}
                    className={`min-h-[52px] px-2 py-2.5 rounded-2xl font-black text-xs flex flex-col items-center justify-center gap-1 border-2 transition-all cursor-pointer ${
                      tool === 'brush'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Paintbrush className="w-4 h-4" />
                    <span>Qalam</span>
                  </button>

                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setTool('fill');
                    }}
                    className={`min-h-[52px] px-2 py-2.5 rounded-2xl font-black text-xs flex flex-col items-center justify-center gap-1 border-2 transition-all cursor-pointer ${
                      tool === 'fill'
                        ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <PaintBucket className="w-4 h-4" />
                    <span>To&apos;ldirish</span>
                  </button>

                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setTool('eraser');
                    }}
                    className={`min-h-[52px] px-2 py-2.5 rounded-2xl font-black text-xs flex flex-col items-center justify-center gap-1 border-2 transition-all cursor-pointer ${
                      tool === 'eraser'
                        ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Eraser className="w-4 h-4" />
                    <span>O&apos;chirish</span>
                  </button>
                </div>

                {/* Brush Options: Size Dots + Compact Boundary Toggle */}
                {tool === 'brush' && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {BRUSH_SIZES.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => {
                            soundFx.playClick();
                            setBrushSize(b.size);
                          }}
                          aria-label={b.label}
                          title={b.label}
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer ${
                            brushSize === b.size
                              ? 'bg-indigo-50 border-indigo-400 text-indigo-800'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <span
                            className="rounded-full bg-current inline-block"
                            style={{
                              width: Math.min(18, Math.round(b.size / 2) + 3),
                              height: Math.min(18, Math.round(b.size / 2) + 3),
                            }}
                          />
                        </button>
                      ))}
                    </div>

                    {/* Smart Boundary Lock Toggle */}
                    <button
                      onClick={() => {
                        soundFx.playClick();
                        setKeepInsideLines((v) => !v);
                      }}
                      title="Chegaradan chiqmasin"
                      className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors ${
                        keepInsideLines
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Chegara</span>
                    </button>
                  </div>
                )}
              </div>

              {/* 16-Color Palette */}
              <div className="bg-white rounded-[24px] border border-slate-200 shadow-md p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-black text-slate-900">Ranglar</h2>
                  <span className="text-xs font-extrabold text-slate-600 flex items-center gap-1.5">
                    <span
                      className="w-4 h-4 rounded-full border border-slate-300 inline-block"
                      style={{ backgroundColor: selectedSwatch.hex }}
                    />
                    {selectedSwatch.name}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {COLORING_PALETTE.map((swatch) => {
                    const isSelected = selectedSwatch.id === swatch.id && tool !== 'eraser';
                    return (
                      <button
                        key={swatch.id}
                        onClick={() => handleSelectColor(swatch)}
                        title={swatch.name}
                        aria-label={swatch.name}
                        style={{
                          backgroundColor: swatch.hex,
                          borderColor: isSelected ? '#0F172A' : swatch.borderHex,
                        }}
                        className={`h-12 w-full rounded-2xl border-2 flex items-center justify-center transition-transform cursor-pointer shadow-xs ${
                          isSelected
                            ? 'scale-105 ring-3 ring-slate-900/20'
                            : 'hover:scale-105 active:scale-95'
                        }`}
                      >
                        {isSelected && (
                          <Check
                            className={`w-5 h-5 stroke-[3] ${
                              swatch.id === 'yellow' ||
                              swatch.id === 'light_pink' ||
                              swatch.id === 'peach'
                                ? 'text-slate-900'
                                : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
