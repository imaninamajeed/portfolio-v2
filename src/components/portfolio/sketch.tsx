import clsx from "clsx";
import {
  Activity,
  Bell,
  BookOpen,
  Box,
  Boxes,
  BrainCircuit,
  Bus,
  Calendar,
  CalendarClock,
  Camera,
  ChartColumn,
  Check,
  ChevronsUp,
  ChevronUp,
  ClipboardCheck,
  ClipboardList,
  Cloud,
  CloudRain,
  CloudSun,
  Command,
  Cpu,
  DatabaseZap,
  Equal,
  FileChartColumn,
  FileSignature,
  FileText,
  Gauge,
  House,
  Images,
  LandPlot,
  LayoutDashboard,
  LayoutGrid,
  Leaf,
  LibraryBig,
  List,
  ListChecks,
  ListTree,
  Map as MapIcon,
  Megaphone,
  MessagesSquare,
  Minus,
  MonitorPlay,
  Navigation,
  Palette,
  Plane,
  PlaneTakeoff,
  PlugZap,
  Radar,
  RadioTower,
  Route,
  Search,
  Settings,
  Settings2,
  Shapes,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Smartphone,
  Sparkles,
  Target,
  TrainFront,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
  Truck,
  UserCog,
  Users,
  Wallet,
  Waypoints,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import type { SketchKind } from "@/data/portfolio";
import { cssVars } from "@/lib/dom";

import s from "./sketch.module.css";

type Tone = "volt" | "ice" | "violet" | "text";

const delay = (d: number) => cssVars({ "--d": `${d}s` });

/** Frame shared by every sketch: dark screen, grid, window chrome (480×300). */
function Shell({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect className={s.bg} width="480" height="300" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} className={s.grid} d={`M${i * 40} 0V300M0 ${i * 30}H480`} />
      ))}
      <rect className={s.panel} x="24" y="24" width="432" height="252" rx="12" />
      <circle className={s.volt} cx="44" cy="44" r="4" />
      <circle className={s.mute} cx="58" cy="44" r="4" />
      <circle className={s.mute} cx="72" cy="44" r="4" />
      <rect className={s.mute} x="364" y="40" width="76" height="8" rx="4" />
      {children}
    </svg>
  );
}

function Kpi({ x, y, w, tone, value }: { x: number; y: number; w: number; tone: Tone; value: number }) {
  return (
    <>
      <rect className={s.panel} x={x} y={y} width={w} height="54" rx="8" />
      <rect className={s.mute} x={x + 12} y={y + 12} width="40" height="5" rx="2.5" />
      <rect className={s[tone]} x={x + 12} y={y + 26} width={value} height="14" rx="3" />
    </>
  );
}

function TableSketch() {
  const tones: Tone[] = ["volt", "ice", "violet", "ice", "volt", "ice"];
  return (
    <Shell>
      <Kpi x={44} y={64} w={124} tone="text" value={54} />
      <Kpi x={178} y={64} w={124} tone="volt" value={40} />
      <Kpi x={312} y={64} w={124} tone="ice" value={64} />
      <rect className={s.mute2} x="44" y="132" width="392" height="128" rx="8" />
      {[72, 236, 316, 384].map((x) => (
        <rect key={x} className={s.mute} x={x} y="140" width="28" height="4" rx="2" />
      ))}
      {tones.map((tone, i) => {
        const y = 156 + i * 18;
        return (
          <g key={i} className={s.pop} style={delay(0.1 + i * 0.08)}>
            <circle className={s[tone]} cx="58" cy={y} r="3.5" />
            <rect className={s.mute} x="72" y={y - 3} width={90 + (i % 3) * 22} height="6" rx="3" />
            <rect className={s.mute2} x="236" y={y - 3} width="60" height="6" rx="3" />
            <rect className={s.mute2} x="316" y={y - 3} width="44" height="6" rx="3" />
            <rect className={s[tone]} x="384" y={y - 5} width={40 - (i % 2) * 12} height="10" rx="5" opacity=".75" />
          </g>
        );
      })}
      <rect className={clsx(s.volt, s.blink)} x="44" y="149" width="2" height="14" rx="1" />
    </Shell>
  );
}

function PeriodsSketch() {
  const heights = [56, 78, 64, 98, 86, 118, 104, 140];
  return (
    <Shell>
      {["D", "W", "M", "Q"].map((tab, i) => (
        <rect key={tab} className={i === 2 ? s.volt : s.mute2} x={44 + i * 34} y="64" width="28" height="18" rx="9" />
      ))}
      <rect className={s.text} x="44" y="96" width="200" height="12" rx="3" />
      <rect className={s.mute} x="44" y="116" width="150" height="6" rx="3" />
      <path className={s.line} d="M56 250H306" />
      {heights.map((h, i) => (
        <rect
          key={i}
          className={clsx(i === 7 ? s.volt : s.text, s.bar)}
          style={delay(i * 0.07)}
          x={66 + i * 30}
          y={250 - h}
          width="16"
          height={h}
          rx="3"
          opacity={i === 7 ? 1 : 0.55}
        />
      ))}
      <path className={clsx(s.iceS, s.draw)} strokeWidth="2" d="M74 196 L104 176 L134 188 L164 150 L194 162 L224 128 L254 142 L284 104" />
      <rect className={s.panel} x="324" y="96" width="112" height="164" rx="8" />
      <rect className={s.volt} x="336" y="110" width="40" height="5" rx="2.5" />
      {[126, 140, 154, 180, 194, 208].map((y, i) => (
        <rect key={y} className={s.mute} x="336" y={y} width={[86, 70, 80, 62, 84, 50][i]} height="5" rx="2.5" />
      ))}
      <rect className={s.volt} x="336" y="230" width="88" height="18" rx="9" opacity=".9" />
    </Shell>
  );
}

function LineSketch() {
  return (
    <Shell>
      <rect className={s.mute2} x="44" y="64" width="268" height="196" rx="8" />
      <path className={s.line} strokeDasharray="3 5" d="M60 120H296M60 170H296M60 220H296" />
      <path
        className={clsx(s.trace, s.draw)}
        strokeWidth="2.5"
        d="M60 228 C 90 220, 104 180, 130 186 S 170 140, 196 150 S 230 120, 250 126"
      />
      <path className={clsx(s.voltS, s.flow)} strokeWidth="2.5" d="M250 126 C 266 118, 282 112, 296 94" />
      <circle className={s.volt} cx="196" cy="150" r="5" />
      <circle className={clsx(s.volt, s.ping)} cx="196" cy="150" r="5" />
      <rect className={s.panel} x="160" y="84" width="92" height="36" rx="6" />
      <rect className={s.volt} x="170" y="94" width="34" height="5" rx="2.5" />
      <rect className={s.mute} x="170" y="106" width="64" height="4" rx="2" />
      {[78, 92, 54, 70, 40].map((w, i) => (
        <g key={i}>
          <rect className={s.mute2} x="330" y={82 + i * 34} width="96" height="10" rx="5" />
          <rect
            className={clsx(i === 2 ? s.volt : s.ice, s.barx)}
            style={delay(i * 0.1)}
            x="330"
            y={82 + i * 34}
            width={w}
            height="10"
            rx="5"
            opacity=".85"
          />
          <rect className={s.mute} x="330" y={70 + i * 34} width="36" height="4" rx="2" />
        </g>
      ))}
    </Shell>
  );
}

function MapSketch() {
  return (
    <Shell>
      <Kpi x={44} y={64} w={124} tone="volt" value={46} />
      <Kpi x={178} y={64} w={124} tone="text" value={60} />
      <Kpi x={312} y={64} w={124} tone="ice" value={38} />
      <rect className={s.mute2} x="44" y="132" width="250" height="128" rx="8" />
      <path className={s.line} strokeWidth="5" strokeLinecap="round" d="M56 200 L 282 230 M 130 140 L 170 252 M 60 250 Q 160 170 286 160" />
      <path className={clsx(s.voltS, s.flow)} strokeWidth="5" strokeLinecap="round" d="M130 140 L 150 196" />
      <circle className={s.volt} cx="150" cy="196" r="5" />
      <circle className={clsx(s.volt, s.ping)} cx="150" cy="196" r="5" />
      <rect className={s.panel} x="306" y="132" width="130" height="128" rx="8" />
      {[50, 72, 40, 90, 62].map((h, i) => (
        <rect
          key={i}
          className={clsx(s.ice, s.bar)}
          style={delay(i * 0.08)}
          x={320 + i * 22}
          y={246 - h}
          width="12"
          height={h}
          rx="2"
          opacity=".8"
        />
      ))}
    </Shell>
  );
}

const ANPR_TABS: [string, number][] = [
  ["Video Source", 34],
  ["Region", 79],
  ["Models", 114],
  ["Messaging", 155],
  ["Post-Processing", 212],
  ["JSON", 261],
];
// [x, width, height] of skyline blocks standing on the horizon (y 126)
const ANPR_CITY: [number, number, number][] = [
  [18, 18, 22],
  [38, 12, 32],
  [52, 20, 18],
  [76, 14, 36],
  [92, 22, 24],
  [150, 16, 28],
  [168, 24, 20],
  [194, 12, 38],
  [208, 22, 26],
];
const ANPR_WINDOWS = [
  [42, 100],
  [80, 96],
  [82, 106],
  [98, 108],
  [154, 104],
  [198, 94],
  [200, 104],
  [212, 108],
];

/**
 * ARM VINO's Configuration page, labelled so it explains itself: the six config tabs, a camera
 * frame with its crop area and detection zone, the plate being read, the Region settings, and the
 * config.json those boxes write. Unlike the other sketches it follows the theme (night scene in
 * dark, day scene in light; see `.scene`) and scales to fit ("meet") so no label is ever cropped;
 * the backdrop is drawn past the viewBox so any letterboxing stays seamless.
 */
function AnprSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.ice} x="14" y="16" width="18" height="18" rx="5" />
      <path className={s.inkS} strokeWidth="1.4" d="M18 22v-2.5h2.5M28 22v-2.5h-2.5M18 28v2.5h2.5M28 28v2.5h-2.5M20.5 25h5" />
      <text className={s.title} x="38" y="24.5" fontSize="9.5">
        ARM VINO
      </text>
      <text className={s.label} x="38" y="34" fontSize="6.4">
        ANPR engine configuration
      </text>
      <rect className={s.volt} x="258" y="18" width="40" height="15" rx="7.5" opacity=".14" />
      <path className={s.accentS} strokeWidth="1.2" d="M265 25.5l2 2 3.5-4" />
      <text className={s.accent} x="273" y="28" fontSize="6.4" fontWeight="600">
        Valid
      </text>
      <rect className={s.volt} x="304" y="17" width="82" height="17" rx="8.5" />
      <path className={s.inkS} strokeWidth="1.2" d="M314 21.5v6m-2.5-2.5 2.5 2.5 2.5-2.5M311 30h6" />
      <text className={s.ink} x="321" y="28.2" fontSize="6.3">
        Export config.json
      </text>

      {/* The six config sections, Region open; English and Malay */}
      {ANPR_TABS.map(([label, x]) => (
        <text key={label} className={label === "Region" ? s.strong : s.label} x={x} y="57" fontSize="6.8" textAnchor="middle">
          {label}
        </text>
      ))}
      <path className={s.aLine} d="M12 64.5H388" />
      <rect className={s.accent} x="66" y="63" width="26" height="2" rx="1" />
      <rect className={s.aPanel} x="346" y="47" width="42" height="13" rx="6.5" />
      <text className={s.label} x="367" y="55.6" fontSize="5.8" textAnchor="middle">
        EN / BM
      </text>

      {/* Reference frame: a road scene from the camera */}
      <rect className={s.ground} x="12" y="72" width="224" height="154" rx="8" />
      <rect className={s.sky} x="12" y="72" width="224" height="54" rx="8" />
      <rect className={s.sky} x="12" y="96" width="224" height="30" />
      <rect className={s.ice} x="12" y="110" width="224" height="16" opacity=".07" />
      {ANPR_CITY.map(([x, w, h]) => (
        <rect key={x} className={s.city} x={x} y={126 - h} width={w} height={h} rx="1.5" />
      ))}
      {ANPR_WINDOWS.map(([x, y]) => (
        <rect key={`${x}-${y}`} className={s.window} x={x} y={y} width="2.5" height="2.5" opacity=".55" />
      ))}
      <path className={s.road} d="M100 126H148L206 226H42Z" />
      <path className={s.lane} strokeWidth="1.2" d="M100 126L42 226M148 126L206 226" />
      <path className={s.lane} strokeWidth="1.4" strokeDasharray="6 7" d="M124 128V226" />

      {/* Car and plate */}
      <ellipse className={s.shade} cx="124" cy="201" rx="38" ry="4" />
      <rect className={s.tyre} x="94" y="196" width="9" height="6" rx="2" />
      <rect className={s.tyre} x="145" y="196" width="9" height="6" rx="2" />
      <path className={s.cabin} d="M102 167L108 152H140L146 167Z" />
      <path className={s.ice} opacity=".22" d="M106 166L111 154.5H137L142 166Z" />
      <rect className={s.car} x="92" y="165" width="64" height="33" rx="8" />
      <circle className={s.lamp} cx="101" cy="178.5" r="9" opacity=".14" />
      <circle className={s.lamp} cx="147" cy="178.5" r="9" opacity=".14" />
      <rect className={s.lamp} x="96" y="176" width="10" height="5" rx="2" />
      <rect className={s.lamp} x="142" y="176" width="10" height="5" rx="2" />
      <rect className={s.shade} x="112" y="174" width="24" height="3" rx="1.5" />
      <rect className={s.plate} x="109" y="183" width="30" height="10" rx="1.5" />
      <text className={clsx(s.mono, s.plateText)} x="124" y="190.2" fontSize="5.6" fontWeight="700" textAnchor="middle">
        WXY 1234
      </text>

      {/* Crop area (marching ants) and camera source */}
      <rect className={s.dataS} x="20" y="80" width="208" height="138" rx="4" strokeWidth="1.2" opacity=".35" />
      <rect className={clsx(s.dataS, s.flow)} x="20" y="80" width="208" height="138" rx="4" strokeWidth="1.2" />
      <rect className={s.ice} x="24" y="84" width="40" height="12" rx="3" />
      <text className={s.ink} x="44" y="92.2" fontSize="5.8" textAnchor="middle">
        Crop area
      </text>
      <rect className={s.osdBg} x="150" y="84" width="74" height="12" rx="3" />
      <circle className={clsx(s.rec, s.blink)} cx="157" cy="90" r="2.2" />
      <text className={s.osd} x="162" y="92.2" fontSize="5.6">
        cam-01, 25 fps
      </text>

      {/* Detection zone, always inside the crop area (the app enforces it), with a scan line,
          drag handles and the cursor dragging it */}
      <rect className={s.zone} x="28" y="174" width="192" height="26" />
      <rect className={s.accentS} x="28" y="174" width="192" height="26" strokeWidth="1.3" />
      <g className={s.scan}>
        <rect className={s.volt} x="28" y="172.5" width="192" height="6" opacity=".18" />
        <rect className={s.accent} x="28" y="175" width="192" height="1.2" />
      </g>
      {[
        [26, 172],
        [218, 172],
        [26, 198],
        [218, 198],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} className={s.accent} x={x} y={y} width="4" height="4" rx="1" />
      ))}
      <rect className={s.volt} x="166" y="160" width="54" height="12" rx="3" />
      <text className={s.ink} x="193" y="168.2" fontSize="5.8" textAnchor="middle">
        Detection zone
      </text>
      <path className={clsx(s.accentS, s.glow)} strokeWidth="1.4" d="M106 184v-4h4M142 184v-4h-4M106 192v4h4M142 192v4h-4" />

      {/* Plate read */}
      <path className={clsx(s.accentS, s.flow)} strokeWidth="1" d="M142 180L156 151" />
      <g className={s.read}>
        <rect className={s.chip} x="146" y="134" width="74" height="17" rx="4" />
        <circle className={s.accent} cx="154" cy="142.5" r="2.2" />
        <text className={clsx(s.mono, s.strong)} x="160" y="145" fontSize="6.4" fontWeight="700">
          WXY 1234
        </text>
        <text className={s.accent} x="214" y="145" fontSize="6" textAnchor="end">
          97%
        </text>
      </g>
      <circle className={clsx(s.accent, s.ping)} cx="220" cy="200" r="3" />
      <g className={s.drag}>
        <path className={s.cursor} d="M220 200V211L223 208L225.4 213L227.2 212.2L224.8 207.3H229Z" />
      </g>

      {/* Region settings, mirroring the two boxes */}
      <rect className={s.aPanel} x="244" y="72" width="144" height="154" rx="8" />
      <text className={s.accent} x="254" y="86" fontSize="5.6" fontWeight="600" letterSpacing=".8">
        REGION
      </text>
      <text className={s.label} x="254" y="100" fontSize="6">
        Detection sensitivity
      </text>
      <rect className={s.field} x="254" y="104" width="124" height="15" rx="4" />
      <text className={s.strong} x="261" y="114.1" fontSize="6.6">
        Low
      </text>
      <path className={s.iconS} d="M366 110.5l2.5 2.5 2.5-2.5" />
      <text className={s.label} x="254" y="134" fontSize="6">
        Crop area
      </text>
      <text className={clsx(s.mono, s.data)} x="378" y="134" fontSize="5.6" textAnchor="end">
        0–100%
      </text>
      <path className={s.aLine} strokeWidth="3" strokeLinecap="round" d="M256 143H376" />
      <rect className={s.data} x="256" y="141.5" width="120" height="3" rx="1.5" />
      <circle className={s.knob} cx="256" cy="143" r="4" />
      <circle className={s.knob} cx="376" cy="143" r="4" />
      <text className={s.label} x="254" y="162" fontSize="6">
        Detection zone
      </text>
      <text className={clsx(s.mono, s.accent)} x="378" y="162" fontSize="5.6" textAnchor="end">
        50–70%
      </text>
      <path className={s.aLine} strokeWidth="3" strokeLinecap="round" d="M256 171H376" />
      <rect className={s.accent} x="316" y="169.5" width="24" height="3" rx="1.5" />
      <circle className={s.knob} cx="316" cy="171" r="4" />
      <circle className={s.knob} cx="340" cy="171" r="4" />
      <text className={s.label} x="254" y="192" fontSize="6">
        Drag boxes on the frame
      </text>
      <rect className={s.volt} x="358" y="185" width="20" height="11" rx="5.5" />
      <circle className={s.tyre} cx="372.5" cy="190.5" r="3.6" />
      <path className={s.aLine} d="M254 203H378" />
      <text className={s.dim} x="254" y="216" fontSize="5.4">
        Stored as 0–1 of the frame
      </text>

      {/* The zone writes config.json */}
      <rect className={s.aPanel} x="12" y="234" width="224" height="52" rx="8" />
      <path className={clsx(s.accentS, s.flow)} strokeWidth="1" opacity=".8" d="M28 200V268" />
      <path className={s.accentS} strokeWidth="1" d="M25.5 265.5l2.5 2.5 2.5-2.5" />
      <text className={clsx(s.mono, s.data)} x="38" y="247" fontSize="6">
        config.json
      </text>
      <text className={s.dim} x="226" y="247" fontSize="5.4" textAnchor="end">
        updates as you edit
      </text>
      <text className={s.mono} x="38" y="260" fontSize="6">
        <tspan className={s.data}>&quot;crop&quot;</tspan>
        <tspan className={s.dim}>{': { "ymin": '}</tspan>
        <tspan className={s.strong}>0</tspan>
        <tspan className={s.dim}>{', "ymax": '}</tspan>
        <tspan className={s.strong}>1</tspan>
        <tspan className={s.dim}>{" }"}</tspan>
      </text>
      <g className={s.glow}>
        <rect className={s.volt} x="34" y="264.5" width="156" height="11" rx="2" opacity=".12" />
      </g>
      <text className={s.mono} x="38" y="272.5" fontSize="6">
        <tspan className={s.accent}>&quot;detect_zone&quot;</tspan>
        <tspan className={s.dim}>{': { "ymin": '}</tspan>
        <tspan className={s.accent}>0.5</tspan>
        <tspan className={s.dim}>{', "ymax": '}</tspan>
        <tspan className={s.accent}>0.7</tspan>
        <tspan className={s.dim}>{" }"}</tspan>
      </text>

      {/* Validation, browser-only storage, and how it reaches the device */}
      <rect className={s.aPanel} x="244" y="234" width="144" height="52" rx="8" />
      <circle className={s.accentS} cx="256" cy="248" r="4" strokeWidth="1.1" />
      <path className={s.accentS} strokeWidth="1.1" d="M254.2 248.1l1.3 1.3 2.6-2.7" />
      <text className={s.accent} x="264" y="250.2" fontSize="6.2" fontWeight="600">
        Draft passes validation
      </text>
      <rect className={s.iconS} x="252" y="258" width="8" height="6" rx="1.2" />
      <text className={s.label} x="264" y="263" fontSize="5.6">
        Saved in this browser only
      </text>
      <path className={s.iconS} d="M256 268.5v5m-2-2 2 2 2-2" />
      <text className={s.label} x="264" y="275" fontSize="5.6">
        Export, then copy to the device
      </text>
    </svg>
  );
}

type Level = "smooth" | "moderate" | "heavy";

// The app's real sidebar: [group, [icon, label][]], 15 modules in all
type NavGroups = [string | null, [LucideIcon, string][]][];
const NITMC_NAV: NavGroups = [
  [null, [[House, "Executive"]]],
  [
    "Operation",
    [
      [Command, "Operation"],
      [RadioTower, "Traffic Data Collector"],
      [Waypoints, "Smart Traffic Light"],
      [Bus, "Bus"],
      [Navigation, "Journey Planner"],
      [LandPlot, "City Planner"],
    ],
  ],
  [
    "Analytics",
    [
      [Sparkles, "Social Media"],
      [MapIcon, "Map Service"],
      [BrainCircuit, "Predictive"],
      [Leaf, "Sustainability"],
      [ShieldAlert, "Road Safety"],
      [TrendingDown, "Bottleneck"],
    ],
  ],
  [
    "System",
    [
      [DatabaseZap, "Data Quality"],
      [UserCog, "Admin Area"],
    ],
  ],
];
const NAV_GROUP = 15;

/** Sidebar rows with their baseline y worked out once, from the group sizes. */
function navRows(nav: NavGroups, rowHeight: number) {
  const rows: { y: number; label: string; icon?: LucideIcon }[] = [];
  let y = 58;
  for (const [group, items] of nav) {
    if (group) {
      rows.push({ y: y + 3, label: group });
      y += NAV_GROUP;
    }
    for (const [icon, label] of items) {
      rows.push({ y, label, icon });
      y += rowHeight;
    }
  }
  return rows;
}

/** The app's own sidebar with one page open (KKR NITMC, RoadPerfect, Isobar, RailMaster CMMSRail, CMMS Lite, RecoAds, CMMS Plus, AirMaster AerOps). */
function Sidebar({ rows, active, height = 244 }: { rows: ReturnType<typeof navRows>; active: string; height?: number }) {
  return (
    <>
      <rect className={s.aPanel} x="12" y="42" width="92" height={height} rx="8" />
      {rows.map(({ y, label, icon: PageIcon }) => {
        if (!PageIcon) {
          return (
            <text key={`group-${label}`} className={s.dim} x="20" y={y} fontSize="5.4" fontWeight="600">
              {label}
            </text>
          );
        }
        const on = label === active;
        return (
          <g key={label}>
            {on && (
              <>
                <rect className={s.volt} x="16" y={y - 7.8} width="84" height="11.4" rx="3.5" opacity=".16" />
                <rect className={s.accent} x="16" y={y - 5.4} width="1.6" height="6.6" rx=".8" />
              </>
            )}
            <PageIcon className={on ? s.navIconOn : s.navIcon} x={21} y={y - 5.6} width={7} height={7} />
            <text className={on ? s.strong : s.label} x="32" y={y} fontSize="6.2" fontWeight={on ? 600 : 400}>
              {label}
            </text>
          </g>
        );
      })}
    </>
  );
}

const NITMC_ROWS = navRows(NITMC_NAV, 11.8);

const NITMC_KPIS: { label: string; value: string; note: string; level?: Level }[] = [
  { label: "Live congestion", value: "31%", note: "Moderate", level: "moderate" },
  { label: "Incident alerts", value: "24", note: "8 critical", level: "heavy" },
  { label: "Average delay", value: "+18 min", note: "Rush hour" },
  { label: "Hotspots", value: "17", note: "Active clusters" },
];
// Map space is 176×130. Side streets first, then the monitored corridors by congestion level.
const NITMC_STREETS =
  "M-4 58L62 46M24 146L44 84L22 -12M44 84L118 74L153 -12M-4 112L36 108L120 118L180 112";
const NITMC_CORRIDORS: [Level, string][] = [
  ["smooth", "M-4 92C24 88 34 86 44 84S58 64 62 46S88 14 112 -12"],
  ["moderate", "M62 46C82 52 100 64 118 74"],
  ["heavy", "M118 74C116 92 120 110 126 146"],
  ["smooth", "M118 74C140 78 158 84 180 88"],
];
const NITMC_QUEUE: { title: string; place: string; badge: string; level: Level | "info" }[] = [
  { title: "Accident", place: "Jalan Pudu Lama", badge: "High", level: "heavy" },
  { title: "Road closure", place: "Jln Chan Sow Lin", badge: "Watch", level: "moderate" },
  { title: "Tweet signal", place: "Near Imbi", badge: "Verify", level: "info" },
];
const NITMC_STEPS = ["Verify", "Dispatch", "Advise", "Clear"];

/**
 * KKR NITMC's Operation Dashboard: the shared sidebar with all 15 modules, headline figures, a
 * congestion map, the incident queue and the operator's next steps. Labels and figures are the
 * app's own (typed mock data); the road layout is illustrative. Follows the theme like the ARM
 * VINO sketch above.
 */
function NitmcSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.ice} x="14" y="14" width="18" height="18" rx="5" />
      <path className={s.inkS} strokeWidth="1.4" strokeLinecap="round" d="M20 28L22 18M26 28L24 18M23 19.5v1.5M23 23v1.5M23 26.5v1.5" />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        KKR NITMC
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        National traffic management centre
      </text>
      <rect className={s.field} x="176" y="15" width="118" height="16" rx="8" />
      <Search className={s.navIcon} x={182} y={19.5} width={7} height={7} />
      <text className={s.label} x="193" y="25.2" fontSize="6">
        Search road, incident, bus
      </text>
      <text className={s.dim} x="287" y="25.2" fontSize="5.8" textAnchor="end">
        ⌘K
      </text>
      <rect className={s.volt} x="300" y="15" width="88" height="16" rx="8" />
      <text className={s.ink} x="344" y="25.3" fontSize="6.4" textAnchor="middle">
        15 modules, one app
      </text>

      {/* Shared sidebar: every module, Operation open */}
      <Sidebar rows={NITMC_ROWS} active="Operation" />

      {/* Headline figures */}
      {NITMC_KPIS.map(({ label, value, note, level }, i) => {
        const x = 112 + i * 70;
        return (
          <g key={label}>
            <rect className={s.aPanel} x={x} y="42" width="66" height="44" rx="7" />
            <text className={s.label} x={x + 8} y="53" fontSize="5.8">
              {label}
            </text>
            <text className={s.title} x={x + 8} y="67.5" fontSize="12.5">
              {value}
            </text>
            {level && <circle className={s[level]} cx={x + 10} cy="77" r="2" />}
            <text className={level ? s.strong : s.dim} x={x + (level ? 15 : 8)} y="79" fontSize="5.6">
              {note}
            </text>
          </g>
        );
      })}

      {/* Congestion map. The nested svg clips the roads to the map. */}
      <rect className={s.ground} x="112" y="92" width="176" height="142" rx="8" />
      <svg x="112" y="92" width="176" height="142" viewBox="0 -6 176 142">
        <path className={s.park} d="M66 -6H96L62 34L48 20Z" />
        <path className={s.park} d="M132 88L172 96L166 109L132 110Z" />
        <path className={s.river} strokeWidth="5" d="M-6 72C24 78 70 66 82 88S70 118 80 142" />
        <path className={s.street} strokeWidth="3" d={NITMC_STREETS} />
        {NITMC_CORRIDORS.map(([level, d]) => (
          <g key={d}>
            <path className={s.casing} strokeWidth="6.5" d={d} />
            <path className={clsx(s.corridor, s[`${level}S`])} strokeWidth="3.6" d={d} />
            <path className={clsx(s.traffic, level === "heavy" && s.slow)} strokeWidth="1.2" d={d} />
          </g>
        ))}

        {/* Incident, pinned where the heavy corridor starts */}
        <circle className={clsx(s.heavy, s.ping)} cx="118" cy="74" r="5" />
        <circle className={s.pin} cx="118" cy="74" r="6.5" />
        <path className={s.pinMark} d="M118 70.8v3.8M118 77v.2" />
        {/* Road closure and tweet signal */}
        <circle className={clsx(s.moderate, s.dot)} cx="119" cy="103" r="3.6" />
        <circle className={clsx(s.data, s.dot)} cx="152" cy="81" r="3.6" />

        {/* Bus running the smooth corridor */}
        <g className={s.bus}>
          <rect className={s.busBody} x="-8" y="-5" width="16" height="10" rx="3" />
          <Bus className={s.busIcon} x={-3.5} y={-3.5} width={7} height={7} />
        </g>
      </svg>
      <rect className={s.osdBg} x="118" y="98" width="76" height="13" rx="4" />
      <circle className={clsx(s.rec, s.blink)} cx="125" cy="104.5" r="2.2" />
      <text className={s.osd} x="131" y="106.8" fontSize="6">
        Live congestion map
      </text>
      <rect className={s.osdBg} x="118" y="217" width="104" height="12" rx="4" />
      {(["smooth", "moderate", "heavy"] as const).map((level, i) => (
        <g key={level}>
          <rect className={s[level]} x={[123, 155, 193][i]} y="221.8" width="6" height="2.4" rx="1.2" />
          <text className={s.osd} x={[131, 163, 201][i]} y="225" fontSize="5.4">
            {["Smooth", "Moderate", "Heavy"][i]}
          </text>
        </g>
      ))}
      <g className={s.read}>
        <rect className={s.chip} x="204" y="126" width="78" height="22" rx="4" />
        <text className={s.strong} x="210" y="135" fontSize="6.2" fontWeight="600">
          Jalan Pudu Lama
        </text>
        <text className={s.heavyText} x="210" y="143.4" fontSize="5.8">
          8 min extra travel time
        </text>
      </g>

      {/* Incident queue; the top alert is the one on the map */}
      <rect className={s.aPanel} x="294" y="92" width="94" height="142" rx="8" />
      <text className={s.strong} x="302" y="105" fontSize="6.6" fontWeight="600">
        Incident queue
      </text>
      <circle className={clsx(s.rec, s.blink)} cx="379" cy="102.8" r="2" />
      {NITMC_QUEUE.map(({ title, place, badge, level }, i) => {
        const y = 112 + i * 39.5;
        const tone = level === "info" ? s.data : s[level];
        return (
          <g key={title}>
            <rect className={s.field} x="300" y={y} width="82" height="35" rx="5" />
            {i === 0 && <rect className={clsx(s.accentS, s.glow)} x="300" y={y} width="82" height="35" rx="5" />}
            <rect className={tone} x="305" y={y + 6} width="2" height="23" rx="1" />
            <text className={s.strong} x="312" y={y + 11} fontSize="6.4" fontWeight="600">
              {title}
            </text>
            <text className={s.label} x="312" y={y + 19.5} fontSize="5.8">
              {place}
            </text>
            <circle className={tone} cx="314" cy={y + 27} r="1.8" />
            <text className={s.strong} x="318.5" y={y + 29} fontSize="5.6">
              {badge}
            </text>
          </g>
        );
      })}

      {/* What the operator does next */}
      <rect className={s.aPanel} x="112" y="240" width="276" height="46" rx="8" />
      <text className={s.strong} x="120" y="252.5" fontSize="6.6" fontWeight="600">
        Operator actions
      </text>
      <text className={s.label} x="380" y="252.5" fontSize="5.8" textAnchor="end">
        12/18 response tasks
      </text>
      {NITMC_STEPS.map((step, i) => {
        const x = 120 + i * 67;
        const on = i === 0;
        return (
          <g key={step}>
            <rect className={on ? s.volt : s.field} x={x} y="260" width="59" height="17" rx="5" />
            <text className={on ? s.ink : s.label} x={x + 29.5} y="270.7" fontSize="6.4" textAnchor="middle">
              {step}
            </text>
            {i < NITMC_STEPS.length - 1 && <path className={s.iconS} d={`M${x + 61.5} 266l2.5 2.5-2.5 2.5`} />}
          </g>
        );
      })}
    </svg>
  );
}

const ROAD_NAV: NavGroups = [
  [
    "Monitor",
    [
      [Gauge, "Overview"],
      [MapIcon, "Map"],
      [List, "Detections"],
      [Route, "Corridors"],
    ],
  ],
  [
    "Operate",
    [
      [Siren, "Alert Management"],
      [ClipboardList, "Work Orders"],
      [FileText, "Reports"],
    ],
  ],
  [
    "Fleet",
    [
      [Truck, "Vehicles"],
      [Cpu, "Devices"],
      [Camera, "Capture"],
    ],
  ],
  [
    "Configure",
    [
      [LayoutGrid, "Modules"],
      [ShieldCheck, "Administration"],
    ],
  ],
];
const ROAD_ROWS = navRows(ROAD_NAV, 13.2);

const ROAD_KPIS: { label: string; value: string; note: string; good?: boolean }[] = [
  { label: "Defects / 100 km", value: "9.0", note: "5,504 open" },
  { label: "Critical open", value: "482", note: "42 fewer", good: true },
  { label: "Within SLA", value: "87%", note: "Target 80%", good: true },
  { label: "Median repair", value: "4.2 days", note: "Was 4.8 days" },
];
/** `bars` fills the app's severity glyph: signal bars, so severity never rests on colour alone. */
const ROAD_ALERTS: { kind: string; road: string; severity: string; bars: number; tone: string; sla: string }[] = [
  { kind: "Pothole", road: "Jalan Cheras", severity: "Critical", bars: 4, tone: s.heavy, sla: "At Risk" },
  { kind: "Pothole", road: "Jalan Ipoh", severity: "High", bars: 3, tone: s.moderate, sla: "On Track" },
  { kind: "Damaged guardrail", road: "Jalan Kuching", severity: "Medium", bars: 2, tone: s.data, sla: "On Track" },
];
const ROAD_STEPS = ["Dispatched", "In Progress", "Repaired", "Verified"];
/** Steps the job on screen has reached; the next one is being waited on. */
const ROAD_REACHED = 2;

/**
 * RoadPerfect's Alert Management: the app's sidebar, headline figures, the photo evidence with its
 * AI detection box, alerts ranked by severity, and the repair followed through to a verified fix.
 * Labels are the app's own and the headline figures come from its sample data; the road scene and
 * the three alerts are illustrative. Follows the theme like the two sketches above.
 */
function RoadPerfectSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.volt} x="14" y="14" width="18" height="18" rx="5" />
      <path className={s.inkS} strokeWidth="1.4" strokeLinecap="round" d="M17.5 19.5H28.5M20.5 19.5L18 27.5M25.5 19.5L28 27.5M23 21.5v1.2M23 25.2v1.8" />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        RoadPerfect
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        Road Intelligence Platform
      </text>
      <rect className={s.field} x="176" y="15" width="118" height="16" rx="8" />
      <Search className={s.navIcon} x={182} y={19.5} width={7} height={7} />
      <text className={s.label} x="193" y="25.2" fontSize="6">
        Road, area or ID
      </text>
      <text className={s.dim} x="287" y="25.2" fontSize="5.8" textAnchor="end">
        ⌘K
      </text>
      <rect className={s.volt} x="300" y="15" width="88" height="16" rx="8" />
      <text className={s.ink} x="344" y="25.3" fontSize="6.4" textAnchor="middle">
        Detect, rank, fix
      </text>

      <Sidebar rows={ROAD_ROWS} active="Alert Management" />

      {/* Headline figures */}
      {ROAD_KPIS.map(({ label, value, note, good }, i) => {
        const x = 112 + i * 70;
        return (
          <g key={label}>
            <rect className={s.aPanel} x={x} y="42" width="66" height="44" rx="7" />
            <text className={s.label} x={x + 8} y="53" fontSize="5.8">
              {label}
            </text>
            <text className={s.title} x={x + 8} y="67.5" fontSize="12.5">
              {value}
            </text>
            {good && <circle className={s.smooth} cx={x + 10} cy="77" r="2" />}
            <text className={good ? s.strong : s.dim} x={x + (good ? 15 : 8)} y="79" fontSize="5.6">
              {note}
            </text>
          </g>
        );
      })}

      {/* Photo evidence: the road as the patrol vehicle's camera saw it */}
      <rect className={s.sky} x="112" y="92" width="176" height="142" rx="8" />
      <path className={s.city} d="M112 144V131Q128 117 146 127T186 125T232 128T288 121V144Z" />
      <path className={s.ground} d="M112 143H288V226a8 8 0 0 1-8 8H120a8 8 0 0 1-8-8Z" />
      <path className={s.road} d="M190 143H206L272 234H124Z" />
      <path className={s.lane} strokeWidth="1.4" d="M191 143L130 234M205 143L266 234" />
      <path className={s.laneFill} d="M197.6 149h.8l.2 5h-1.2zM197.2 161h1.6l.3 8h-2.2zM196.7 178h2.6l.4 13h-3.4zM196 203h4l.6 20h-5.2z" />
      <path className={s.hole} d="M162 199.5L164.5 195.5L170 194L175 192.4L182 193.4L187.5 196L189 200L185.5 203.6L179 205.2L173.5 206L166.5 204.4Z" />
      <path className={s.puddle} d="M171 202.4Q174 199.6 180 200.2T185 201.6Q180 204 175.5 204T171 202.4Z" />

      {/* What the model found in it */}
      <rect className={s.zone} x="157" y="186" width="36" height="26" rx="2" />
      <path className={s.scan} stroke="var(--volt)" strokeWidth="1" d="M158 187.5H192" />
      <path className={clsx(s.voltS, s.glow)} strokeWidth="1.8" strokeLinecap="round" d="M157 193V186H164M186 186H193V193M193 205V212H186M164 212H157V205" />
      <rect className={s.volt} x="156" y="173" width="46" height="10.5" rx="3" />
      <text className={s.ink} x="179" y="180.4" fontSize="6" textAnchor="middle">
        Pothole 94%
      </text>

      <rect className={s.osdBg} x="118" y="98" width="70" height="13" rx="4" />
      <text className={s.osd} x="124" y="106.8" fontSize="6">
        Evidence, frame 2 of 3
      </text>
      <rect className={s.osdBg} x="231" y="98" width="51" height="13" rx="4" />
      <rect className={s.volt} x="235" y="101.5" width="10" height="6" rx="3" />
      <circle className={s.tyre} cx="242" cy="104.5" r="2.2" />
      <text className={s.osd} x="248.5" y="106.8" fontSize="6">
        AI overlay
      </text>

      {/* The same defect on the map */}
      <rect className={s.mapInset} x="230" y="186" width="52" height="42" rx="5" />
      <path className={s.street} strokeWidth="2.2" d="M234 218L278 208M242 190L250 224M268 190L262 224" />
      <path className={s.casing} strokeWidth="4.4" d="M234 199C246 200 258 204 278 196" />
      <path className={clsx(s.corridor, s.smoothS)} strokeWidth="2.4" d="M234 199C246 200 258 204 278 196" />
      <circle className={clsx(s.heavy, s.ping)} cx="256" cy="201" r="3" />
      <circle className={clsx(s.heavy, s.dot)} cx="256" cy="201" r="3.6" />

      <g className={s.read}>
        <rect className={s.chip} x="210" y="150" width="72" height="22" rx="4" />
        <text className={s.strong} x="216" y="159" fontSize="6.2" fontWeight="600">
          Jalan Cheras
        </text>
        <text className={s.heavyText} x="216" y="167.4" fontSize="5.8">
          Critical, SLA At Risk
        </text>
      </g>

      {/* Alerts, most severe first; the top one is the one in the frame */}
      <rect className={s.aPanel} x="294" y="92" width="94" height="142" rx="8" />
      <text className={s.strong} x="302" y="105" fontSize="6.6" fontWeight="600">
        Alerts by severity
      </text>
      <circle className={clsx(s.rec, s.blink)} cx="379" cy="102.8" r="2" />
      {ROAD_ALERTS.map(({ kind, road, severity, bars, tone, sla }, i) => {
        const y = 112 + i * 39.5;
        return (
          <g key={road}>
            <rect className={s.field} x="300" y={y} width="82" height="35" rx="5" />
            {i === 0 && <rect className={clsx(s.accentS, s.glow)} x="300" y={y} width="82" height="35" rx="5" />}
            <text className={s.strong} x="307" y={y + 11} fontSize="6.4" fontWeight="600">
              {kind}
            </text>
            <text className={s.label} x="307" y={y + 19.5} fontSize="5.8">
              {road}
            </text>
            {[2.6, 3.8, 5, 6.2].map((h, b) => (
              <rect key={h} className={b < bars ? tone : s.barOff} x={307 + b * 2.4} y={y + 29.4 - h} width="1.7" height={h} rx=".5" />
            ))}
            <text className={s.strong} x="318.5" y={y + 29} fontSize="5.6">
              {severity}
            </text>
            <text className={s.label} x="377" y={y + 29} fontSize="5.4" textAnchor="end">
              {sla}
            </text>
          </g>
        );
      })}

      {/* The repair, closed only by a clear re-scan */}
      <rect className={s.aPanel} x="112" y="240" width="276" height="46" rx="8" />
      <text className={s.strong} x="120" y="252.5" fontSize="6.6" fontWeight="600">
        Repair progress
      </text>
      <text className={s.label} x="380" y="252.5" fontSize="5.8" textAnchor="end">
        Verified by a clear re-scan
      </text>
      {ROAD_STEPS.map((step, i) => {
        const x = 149.5 + i * 67;
        const done = i < ROAD_REACHED;
        const next = i === ROAD_REACHED;
        return (
          <g key={step}>
            {i < ROAD_STEPS.length - 1 && (
              <path
                className={clsx(i < ROAD_REACHED ? s.accentS : s.aLine, i === ROAD_REACHED - 1 && s.flow)}
                strokeWidth="1.3"
                strokeDasharray={i < ROAD_REACHED ? undefined : "2 2"}
                d={`M${x + 8} 264H${x + 59}`}
              />
            )}
            {done && <circle className={s.volt} cx={x} cy="264" r="5.6" />}
            {done && <Check className={s.stepIcon} x={x - 3.5} y={260.5} width={7} height={7} strokeWidth={3} />}
            {!done && <circle className={next ? clsx(s.accentS, s.glow) : s.aLine} strokeWidth={next ? 1.6 : 1} strokeDasharray={next ? undefined : "2 2"} cx={x} cy="264" r="5" />}
            {next && <circle className={clsx(s.accent, s.blink)} cx={x} cy="264" r="1.8" />}
            <text className={i === ROAD_REACHED - 1 ? s.strong : s.label} x={x} y="279.5" fontSize="6.2" fontWeight={i === ROAD_REACHED - 1 ? 600 : 400} textAnchor="middle">
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const ISOBAR_ROWS = navRows(
  [
    [
      null,
      [
        [LayoutDashboard, "Dashboard"],
        [TriangleAlert, "Alerts"],
        [List, "Locations"],
        [MapIcon, "Map"],
      ],
    ],
    [
      "Your Locations",
      [
        [CloudRain, "Subang Jaya"],
        [CloudRain, "Mukah"],
        [Cloud, "Tokyo"],
      ],
    ],
  ],
  13.2,
);
const ISOBAR_TEMPS: Record<string, string> = { "Subang Jaya": "25°", Mukah: "28°", Tokyo: "14°" };

/**
 * Daily highs in °C as [ECMWF, GFS, ICON]. `level` follows the app's rule: the models are within
 * 2° of each other for High, within 3.5° for Medium, further apart for Low.
 */
const ISOBAR_DAYS: { day: string; highs: [number, number, number]; level: "High" | "Medium" | "Low" }[] = [
  { day: "Today", highs: [30, 30.7, 29.4], level: "High" },
  { day: "Wed", highs: [31, 31.6, 30.3], level: "High" },
  { day: "Thu", highs: [31.2, 32, 30.6], level: "High" },
  { day: "Fri", highs: [32, 32.8, 31.1], level: "High" },
  { day: "Sat", highs: [31.5, 33.2, 30.4], level: "Medium" },
  { day: "Sun", highs: [31.2, 34, 30], level: "Low" },
  { day: "Mon", highs: [30.8, 34.4, 29.3], level: "Low" },
];
const ISOBAR_DOTS = { High: 3, Medium: 2, Low: 1 };
const ISOBAR_MODELS = [
  { name: "ECMWF", line: s.dataS, dot: s.data },
  { name: "GFS", line: s.moderateS, dot: s.moderate },
  { name: "ICON", line: s.smoothS, dot: s.smooth },
];
const dayX = (i: number) => 137 + i * 23;
const highY = (t: number) => Math.round((248 - (t - 29) * 12.4) * 10) / 10;
const highsPath = (points: number[]) => points.map((t, i) => `${i ? "L" : "M"}${dayX(i)} ${highY(t)}`).join("");
/** Between the warmest and coolest model each day: out along the top, back along the bottom. */
const ISOBAR_SPREAD = `${highsPath(ISOBAR_DAYS.map((d) => Math.max(...d.highs)))}${ISOBAR_DAYS.map(
  (d, i) => `L${dayX(i)} ${highY(Math.min(...d.highs))}`,
)
  .reverse()
  .join("")}Z`;

const ISOBAR_ALERTS: { title: string; place: string; type: string; source: string; tone: string }[] = [
  { title: "Thunderstorms", place: "Subang Jaya", type: "Warning", source: "Official: MET Malaysia", tone: s.heavy },
  { title: "Thunderstorms", place: "Mukah", type: "Advisory", source: "Forecast Signal", tone: s.moderate },
  { title: "Heavy Rain", place: "Mukah", type: "Advisory", source: "Forecast Signal", tone: s.moderate },
];
/** Low-discrepancy steps scatter the drops evenly, right of the summary text. */
const ISOBAR_RAIN = Array.from({ length: 18 }, (_, i) => [
  Math.round(158 + ((i * 0.7549) % 1) * 114),
  Math.round(((i * 0.5698) % 1) * 88),
]);

/**
 * Isobar's dashboard: the place and its weather now, the three models drifting apart over the week
 * with the confidence each day earns, alerts with official ones first, and the rain map under its
 * isobars. Labels and the confidence rule are the app's own; the readings, alerts and map are
 * illustrative. Follows the theme like the sketches above.
 */
function IsobarSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar, with the app's own mark: two isobars around a low */}
      <rect className={s.tyre} x="14" y="14" width="18" height="18" rx="5" />
      <path className={s.isoOuter} d="M31 23.4C30.5 26 27.6 28.5 25 29.4S18.6 28.4 16.8 25.4S16.4 19.4 18.6 17.5S25.2 15.9 28 17.3S31.5 21 31 23.4Z" />
      <path className={s.isoInner} d="M27.3 21C27.3 22.6 25.6 24.3 23.9 24.4S21 22.6 21.1 21S22.8 18.9 24.4 18.9S27.3 19.6 27.3 21Z" />
      <circle className={s.osd} cx="24.1" cy="21.6" r="1.3" />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        Isobar
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        Weather, alerts and forecast confidence
      </text>
      <rect className={s.field} x="176" y="15" width="118" height="16" rx="8" />
      <Search className={s.navIcon} x={182} y={19.5} width={7} height={7} />
      <text className={s.label} x="193" y="25.2" fontSize="6">
        Search Locations
      </text>
      <text className={s.dim} x="287" y="25.2" fontSize="5.8" textAnchor="end">
        /
      </text>
      <rect className={s.volt} x="300" y="15" width="88" height="16" rx="8" />
      <text className={s.ink} x="344" y="25.3" fontSize="6.4" textAnchor="middle">
        3 models compared
      </text>

      <Sidebar rows={ISOBAR_ROWS} active="Dashboard" height={120} />
      {ISOBAR_ROWS.map(({ y, label }) =>
        ISOBAR_TEMPS[label] ? (
          <text key={label} className={s.strong} x="97" y={y} fontSize="6.2" textAnchor="end">
            {ISOBAR_TEMPS[label]}
          </text>
        ) : null,
      )}

      {/* Rain map. The nested svg clips the isobars to it. */}
      <rect className={s.sky} x="12" y="168" width="92" height="118" rx="8" />
      <svg x="12" y="168" width="92" height="118" viewBox="0 -5 92 118">
        <path className={s.park} d="M-4 30C8 34 12 46 20 54S26 76 38 86S50 104 48 122H8V113A8 8 0 0 1 0 105H-4Z" />
        <path className={s.park} d="M96 62C84 66 80 78 70 84S66 100 74 106S88 108 96 104Z" />
        <g className={s.rainCells}>
          <path className={s.smooth} d="M30 40C38 30 56 30 66 40S76 64 62 72S36 74 28 62S24 48 30 40Z" />
          <path className={s.moderate} d="M38 46C44 38 56 40 61 47S62 62 53 65S38 64 35 57S34 50 38 46Z" />
          <path className={s.heavy} d="M44 50C48 46 54 48 55 53S51 60 47 59S41 54 44 50Z" />
        </g>
        <path className={s.isobar} d="M62 52C62 60 55 66 47 66S34 60 34 52S41 39 49 39S62 44 62 52Z" />
        <path className={s.isobar} d="M75 53C74 68 60 78 46 77S21 66 22 51S35 28 50 28S76 38 75 53Z" />
        <path className={s.isobar} d="M89 55C87 76 66 91 44 89S8 72 9 50S30 16 51 16S91 34 89 55Z" />
        <path className={s.isobar} d="M-4 82C10 98 28 104 46 103S88 92 100 72" />
        {[
          ["988", 48, 41],
          ["992", 48, 79],
          ["996", 14, 67],
          ["1000", 62, 102],
        ].map(([value, x, y]) => (
          <text key={value} className={s.isobarText} x={x} y={y} fontSize="5" textAnchor="middle">
            {value}
          </text>
        ))}
        <circle className={clsx(s.osd, s.ping)} cx="48.5" cy="53" r="4" />
        <circle className={s.pin} cx="48.5" cy="53" r="5" />
        <text className={s.osd} x="48.5" y="55.4" fontSize="6.6" fontWeight="700" textAnchor="middle">
          L
        </text>
      </svg>
      <rect className={s.osdBg} x="17" y="173" width="66" height="13" rx="4" />
      <circle className={clsx(s.rec, s.blink)} cx="23.5" cy="179.5" r="2" />
      <text className={s.osd} x="28.5" y="181.7" fontSize="5.8">
        Rain, last two hours
      </text>

      {/* The place now */}
      <rect className={s.sky} x="112" y="42" width="276" height="84" rx="8" />
      <svg x="112" y="42" width="276" height="84" viewBox="0 0 276 84">
        <path className={s.city} opacity=".55" d="M150 90C132 90 130 66 148 63C150 44 176 38 187 52C196 42 214 48 214 62C232 62 232 90 216 90Z" />
        <path className={s.city} opacity=".8" d="M206 66C188 66 188 42 205 40C207 18 238 12 248 30C262 24 276 32 274 46C284 50 282 66 272 66Z" />
        <g className={s.rain}>
          {ISOBAR_RAIN.map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y}l-1.6 6M${x} ${y - 88}l-1.6 6`} />
          ))}
        </g>
      </svg>
      <House className={s.navIcon} x={120} y={49.4} width={7} height={7} />
      <text className={s.label} x="130" y="55.2" fontSize="5.8">
        Home, Tuesday 08:15 local time
      </text>
      <text className={s.title} x="120" y="73.5" fontSize="17">
        Subang Jaya
      </text>
      <text className={s.label} x="120" y="83.5" fontSize="6.2">
        Selangor, Malaysia
      </text>
      <text className={s.strong} x="120" y="96.5" fontSize="6.8">
        Hot and humid. Rain now, easing around 10 AM.
      </text>
      <rect className={s.volt} x="120" y="104" width="52" height="15" rx="7.5" />
      <text className={s.ink} x="146" y="113.8" fontSize="6.2" textAnchor="middle">
        Full Forecast
      </text>
      <rect className={s.chip} x="177" y="104" width="56" height="15" rx="7.5" />
      <text className={s.strong} x="205" y="113.8" fontSize="6.2" textAnchor="middle">
        14-Day Outlook
      </text>
      <text className={s.title} x="380" y="82" fontSize="31" textAnchor="end">
        25°C
      </text>
      <text className={s.strong} x="380" y="97" fontSize="7" textAnchor="end">
        Light Drizzle
      </text>
      <text className={s.label} x="380" y="107" fontSize="6" textAnchor="end">
        H 30° L 25°
      </text>

      {/* Forecast confidence: the wider the models spread, the less to trust the day */}
      <rect className={s.aPanel} x="112" y="132" width="176" height="154" rx="8" />
      <text className={s.strong} x="120" y="145" fontSize="6.6" fontWeight="600">
        Forecast Confidence
      </text>
      {ISOBAR_MODELS.map(({ name, dot }, i) => (
        <g key={name}>
          <rect className={dot} x={[199, 233, 257][i]} y="141.8" width="6" height="2.2" rx="1.1" />
          <text className={s.label} x={[207, 241, 265][i]} y="145" fontSize="5.4">
            {name}
          </text>
        </g>
      ))}
      <text className={s.label} x="120" y="156" fontSize="6">
        The models agree closely through Fri, then start to diverge.
      </text>
      {[30, 32, 34].map((t) => (
        <g key={t}>
          <path className={s.aLine} strokeWidth=".6" d={`M133 ${highY(t)}H280`} />
          <text className={s.dim} x="128" y={highY(t) + 2} fontSize="5.4" textAnchor="end">
            {t}°
          </text>
        </g>
      ))}
      <path className={s.spread} d={ISOBAR_SPREAD} />
      {ISOBAR_MODELS.map(({ name, line, dot }, m) => (
        <g key={name}>
          <path className={clsx(s.corridor, line, s.draw)} strokeWidth="1.6" d={highsPath(ISOBAR_DAYS.map((d) => d.highs[m]))} />
          {ISOBAR_DAYS.map(({ day, highs }, i) => (
            <circle key={day} className={clsx(dot, s.pop)} style={delay(0.2 + i * 0.12)} cx={dayX(i)} cy={highY(highs[m])} r="1.7" />
          ))}
        </g>
      ))}
      {ISOBAR_DAYS.map(({ day, level }, i) => (
        <g key={day}>
          <text className={s.strong} x={dayX(i)} y="260" fontSize="5.8" textAnchor="middle">
            {day}
          </text>
          {[0, 1, 2].map((d) => (
            <circle key={d} className={d < ISOBAR_DOTS[level] ? s.accent : s.barOff} cx={dayX(i) - 4.6 + d * 4.6} cy="268" r="1.7" />
          ))}
          <text className={s.label} x={dayX(i)} y="278.5" fontSize="5.4" textAnchor="middle">
            {level}
          </text>
        </g>
      ))}
      <path className={clsx(s.accentS, s.glow)} strokeWidth="1" strokeDasharray="2 2" d={`M${dayX(5)} ${highY(34) + 4}V${highY(30) - 4}`} />
      <g className={s.read}>
        <rect className={s.chip} x="140" y="169" width="78" height="22" rx="4" />
        <text className={s.strong} x="146" y="178" fontSize="6.2" fontWeight="600">
          Sun, Low confidence
        </text>
        <text className={s.label} x="146" y="186.4" fontSize="5.8">
          Highs from 30° to 34°
        </text>
      </g>

      {/* Alerts: official ones first, the app's own forecast signals labelled as such */}
      <rect className={s.aPanel} x="294" y="132" width="94" height="154" rx="8" />
      <text className={s.strong} x="302" y="145" fontSize="6.6" fontWeight="600">
        Alerts
      </text>
      <circle className={clsx(s.rec, s.blink)} cx="379" cy="142.8" r="2" />
      {ISOBAR_ALERTS.map(({ title, place, type, source, tone }, i) => {
        const y = 152 + i * 43.5;
        return (
          <g key={`${title}-${place}`}>
            <rect className={s.field} x="300" y={y} width="82" height="39.5" rx="5" />
            {i === 0 && <rect className={clsx(s.accentS, s.glow)} x="300" y={y} width="82" height="39.5" rx="5" />}
            <rect className={tone} x="305" y={y + 6} width="2" height="27.5" rx="1" />
            <text className={s.strong} x="312" y={y + 11.5} fontSize="6.4" fontWeight="600">
              {title}
            </text>
            <text className={s.label} x="312" y={y + 21.5} fontSize="5.8">
              {type}, {place}
            </text>
            <text className={i === 0 ? s.strong : s.label} x="312" y={y + 32} fontSize="5.6">
              {source}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const RAIL_ROWS = navRows(
  [
    [
      "Assets",
      [
        [Route, "Network"],
        [TrainFront, "Fleet"],
        [House, "Depots"],
        [ListTree, "Assets"],
      ],
    ],
    [
      "Maintenance",
      [
        [Smartphone, "My Day"],
        [ClipboardList, "Work Orders"],
        [Calendar, "Plan"],
        [Box, "Stores"],
      ],
    ],
    [
      "Administration",
      [
        [UserCog, "People and Access"],
        [Shapes, "3D Models"],
      ],
    ],
    ["Help", [[BookOpen, "User Manual"]]],
  ],
  14.6,
);

type Kpi4 = { label: string; value: string; note: string; tone?: string }[];
/** The row of four headline figures above a scene's main panels. */
function Figures({ items }: { items: Kpi4 }) {
  return (
    <>
      {items.map(({ label, value, note, tone }, i) => {
        const x = 112 + i * 70;
        return (
          <g key={label}>
            <rect className={s.aPanel} x={x} y="42" width="66" height="44" rx="7" />
            <text className={s.label} x={x + 8} y="53" fontSize="5.8">
              {label}
            </text>
            <text className={s.title} x={x + 8} y="67.5" fontSize="12.5">
              {value}
            </text>
            {tone && <circle className={tone} cx={x + 10} cy="77" r="2" />}
            <text className={tone ? s.strong : s.dim} x={x + (tone ? 15 : 8)} y="79" fontSize="5.6">
              {note}
            </text>
          </g>
        );
      })}
    </>
  );
}

const RAIL_KPIS: Kpi4 = [
  { label: "Fleet available", value: "97/107", note: "81 required", tone: s.smooth },
  { label: "PM compliance", value: "99.8%", note: "Target 95%", tone: s.smooth },
  { label: "Open defects", value: "17", note: "4 at P1", tone: s.heavy },
  { label: "Lifts, escalators", value: "99.6%", note: "Target 98%", tone: s.smooth },
];

/** A point on the car: `l` along it, `h` up from the floor, `d` back from the near side. */
const carPoint = (l: number, h: number, d = 0): [number, number] => [
  Math.round((135 + l + d * 0.5) * 10) / 10,
  Math.round((176 - l * 0.075 - h - d * 0.42) * 10) / 10,
];
const facet = (...points: [number, number, number?][]) => `M${points.map((p) => carPoint(...p).join(" ")).join("L")}Z`;
/** A panel on the car's near side. */
const sidePanel = (l1: number, l2: number, h1: number, h2: number) => facet([l1, h1], [l2, h1], [l2, h2], [l1, h2]);

/** A box seen from its near side, lit from above and shaded at the end. */
function CarBox({ l, h, d, tone }: { l: [number, number]; h: [number, number]; d: [number, number]; tone: string }) {
  const [l1, l2] = l;
  const [h1, h2] = h;
  const [d1, d2] = d;
  const top = facet([l1, h2, d1], [l2, h2, d1], [l2, h2, d2], [l1, h2, d2]);
  const end = facet([l2, h1, d1], [l2, h2, d1], [l2, h2, d2], [l2, h1, d2]);
  return (
    <>
      <path className={tone} d={facet([l1, h1, d1], [l2, h1, d1], [l2, h2, d1], [l1, h2, d1])} />
      <path className={tone} d={top} />
      <path className={s.lit} d={top} />
      <path className={tone} d={end} />
      <path className={s.shade} d={end} />
    </>
  );
}

const CAR_DOORS = [30, 80, 130, 180];
const CAR_WINDOWS: [number, number][] = [
  [5, 27],
  [51, 77],
  [101, 127],
  [151, 177],
  [201, 210],
];
const CAR_BOGIES: { l: number; tone: string }[] = [
  { l: 14, tone: s.heavy },
  { l: 164, tone: s.smooth },
];

const RAIL_STATIONS: { code: string; name: string; tone: string }[] = [
  { code: "KG18A", name: "Bukit Bintang", tone: s.smooth },
  { code: "KG20", name: "Tun Razak Exchange", tone: s.moderate },
  { code: "KG21", name: "Cochrane", tone: s.heavy },
  { code: "KG22", name: "Maluri", tone: s.smooth },
  { code: "KG23", name: "Taman Pertama", tone: s.smooth },
  { code: "KG24", name: "Taman Midah", tone: s.smooth },
];
const RAIL_YARD: { road: string; train: string; note: string; tone: string }[] = [
  { road: "Pit road 1", train: "KG-T23", note: "Release blocked", tone: s.heavy },
  { road: "Stabling S4", train: "KG-T19", note: "Blocked in by KG-T21", tone: s.moderate },
  { road: "Stabling S1", train: "KG-T02", note: "Ready", tone: s.smooth },
];

/**
 * RailMaster CMMSRail's Fleet page: a car in 3D with each system in its condition's colour, the Kajang Line
 * by station and the yard board that says which trains may leave. Labels are the app's own and the
 * headline figures come from its demo data; the car, line and yard are cut down to fit. Follows
 * the theme like the sketches above.
 */
function RailCmmsSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.ice} x="14" y="14" width="18" height="18" rx="5" />
      <path className={s.inkS} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M20.6 27.4V18.6h3a2.3 2.3 0 0 1 0 4.6h-3m3 0 2.2 4.2" />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        RailMaster CMMSRail
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        Maintenance for MRT and LRT operators
      </text>
      <rect className={s.field} x="176" y="15" width="118" height="16" rx="8" />
      <Search className={s.navIcon} x={182} y={19.5} width={7} height={7} />
      <text className={s.label} x="193" y="25.2" fontSize="6">
        Trains, stations, assets
      </text>
      <text className={s.dim} x="287" y="25.2" fontSize="5.8" textAnchor="end">
        Ctrl K
      </text>
      <rect className={s.volt} x="300" y="15" width="88" height="16" rx="8" />
      <text className={s.ink} x="344" y="25.3" fontSize="6.4" textAnchor="middle">
        Safety rules built in
      </text>

      <Sidebar rows={RAIL_ROWS} active="Fleet" />
      <Figures items={RAIL_KPIS} />

      {/* View in 3D: every system on the car in its condition's colour */}
      <rect className={s.aPanel} x="112" y="92" width="276" height="112" rx="8" />
      <text className={s.strong} x="120" y="105" fontSize="6.6" fontWeight="600">
        KG-T23, car 2
      </text>
      <text className={s.label} x="120" y="114" fontSize="5.8">
        View in 3D
      </text>
      <ellipse className={s.carShadow} cx="246" cy="184" rx="122" ry="9" transform="rotate(-4.3 246 184)" />
      <CarBox l={[86, 116]} h={[-8, 0]} d={[4, 18]} tone={s.cabin} />
      <CarBox l={[136, 154]} h={[-9, 0]} d={[2, 16]} tone={s.smooth} />
      {CAR_BOGIES.map(({ l, tone }) => (
        <g key={l} className={tone}>
          {[l + 5, l + 29].map((w) => {
            const [bx, by] = carPoint(w, -8, 16);
            const [x, y] = carPoint(w, -8);
            return (
              <g key={w}>
                <circle cx={bx} cy={by} r="5" />
                <circle className={s.shade} cx={bx} cy={by} r="5" />
                <circle cx={x} cy={y} r="6" />
                <circle className={s.shade} cx={x} cy={y} r="3.6" />
                <circle cx={x} cy={y} r="1.6" />
              </g>
            );
          })}
          <path d={sidePanel(l, l + 34, -7, -2.5)} />
          <path className={s.lit} d={sidePanel(l, l + 34, -3.6, -2.5)} />
        </g>
      ))}
      <CarBox l={[0, 212]} h={[0, 34]} d={[0, 22]} tone={s.carBody} />
      <path className={s.glass} d={facet([212, 13, 3], [212, 28, 3], [212, 28, 19], [212, 13, 19])} />
      <path className={s.glass} opacity=".55" d={sidePanel(0, 212, 4, 6.5)} />
      {CAR_WINDOWS.map(([a, b]) => (
        <path key={a} className={s.glass} d={sidePanel(a, b, 13, 26)} />
      ))}
      {CAR_DOORS.map((l) => (
        <g key={l}>
          <path className={s.smooth} d={sidePanel(l, l + 18, 0, 30)} />
          <path className={s.lit} d={sidePanel(l - 1, l + 19, 29, 31.5)} />
          <path className={s.shade} d={`${sidePanel(l + 2, l + 8, 13, 26)}${sidePanel(l + 10, l + 16, 13, 26)}${sidePanel(l + 8.7, l + 9.3, 0, 29)}`} />
        </g>
      ))}
      <CarBox l={[36, 80]} h={[34, 40]} d={[5, 17]} tone={s.smooth} />
      <CarBox l={[134, 178]} h={[34, 40]} d={[5, 17]} tone={s.moderate} />
      {[47, 69, 145, 167].map((l) => {
        const [x, y] = carPoint(l, 40, 11);
        return <ellipse key={l} className={s.shade} cx={x} cy={y} rx="7" ry="1.9" transform={`rotate(-4.3 ${x} ${y})`} />;
      })}

      {/* The bogie that keeps the train in the depot */}
      <path className={clsx(s.accentS, s.glow)} strokeWidth="1.4" strokeDasharray="3 2" d={sidePanel(9, 53, -16, 1)} />
      <g className={s.read}>
        <path className={s.accentS} strokeWidth="1" d="M188 187H199" />
        <rect className={s.chip} x="199" y="177" width="88" height="22" rx="4" />
        <text className={s.strong} x="205" y="186" fontSize="6.2" fontWeight="600">
          Bogie 1, Fault
        </text>
        <text className={s.heavyText} x="205" y="194.4" fontSize="5.8">
          Wheel flat, 1 open work order
        </text>
      </g>
      {(["OK", "Due", "Fault"] as const).map((label, i) => (
        <g key={label}>
          <circle className={[s.smooth, s.moderate, s.heavy][i]} cx={[320, 340, 362][i]} cy="194" r="2" />
          <text className={s.label} x={[324, 344, 366][i]} y="196" fontSize="5.4">
            {label}
          </text>
        </g>
      ))}

      {/* The line by station */}
      <rect className={s.aPanel} x="112" y="210" width="154" height="76" rx="8" />
      <text className={s.strong} x="120" y="222" fontSize="6.6" fontWeight="600">
        MRT Kajang Line
      </text>
      <text className={s.label} x="258" y="222" fontSize="5.6" textAnchor="end">
        29 stations
      </text>
      <rect className={s.field} x="117" y="227" width="84" height="25" rx="4" />
      <text className={s.dim} x="121" y="233" fontSize="4.8">
        Underground
      </text>
      <path className={clsx(s.corridor, s.smoothS)} strokeWidth="2.6" d="M114 240H264" />
      <path className={s.traffic} strokeWidth="1" d="M114 240H264" />
      {RAIL_STATIONS.map(({ code, name, tone }, i) => {
        const x = 127 + i * 22;
        return (
          <g key={code}>
            <circle className={s.station} cx={x} cy="240" r="4" />
            {tone === s.heavy && <circle className={clsx(tone, s.ping)} cx={x} cy="240" r="2.2" />}
            <circle className={tone} cx={x} cy="240" r="2.2" />
            <text className={s.label} x={x} y="250" fontSize="4.8" textAnchor="middle">
              {code}
            </text>
            <text className={s.strong} x={x - 4} y="258" fontSize="5.2" transform={`rotate(32 ${x - 4} 258)`}>
              {name}
            </text>
          </g>
        );
      })}

      {/* Yard board: a train leaves only when released, with nothing in its way */}
      <rect className={s.aPanel} x="272" y="210" width="116" height="76" rx="8" />
      <text className={s.strong} x="280" y="222" fontSize="6.6" fontWeight="600">
        Trains ready
      </text>
      <text className={s.label} x="380" y="222" fontSize="5.6" textAnchor="end">
        23/29 at 06:00
      </text>
      {RAIL_YARD.map(({ road, train, note, tone }, i) => {
        const y = 227 + i * 18.6;
        return (
          <g key={train}>
            <text className={s.label} x="280" y={y + 9.6} fontSize="5.2">
              {road}
            </text>
            <path className={s.aLine} strokeWidth="13" strokeDasharray="1.4 3" d={`M312 ${y + 8}H384`} />
            <rect className={s.trainTile} x="315" y={y} width="65" height="16" rx="3" />
            <rect className={tone} x="315" y={y} width="2.4" height="16" rx="1.2" />
            <text className={s.strong} x="321" y={y + 6.8} fontSize="5.6" fontWeight="600">
              {train}
            </text>
            <text className={s.label} x="321" y={y + 13.2} fontSize="5">
              {note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const LITE_ROWS = navRows(
  [
    [
      "Overview",
      [
        [LayoutDashboard, "Dashboard"],
        [MapIcon, "Network Map"],
      ],
    ],
    [
      "Assets",
      [
        [Route, "Asset Register"],
        [Boxes, "Inventory"],
      ],
    ],
    [
      "Work",
      [
        [ClipboardList, "Work Orders"],
        [ClipboardCheck, "Inspections"],
        [CalendarClock, "Scheduled Servicing"],
      ],
    ],
    [
      "People & Contracts",
      [
        [Users, "Workforce"],
        [FileSignature, "Contracts"],
      ],
    ],
    [
      "Insights",
      [
        [ChartColumn, "Analysis"],
        [FileText, "Reports"],
        [PlugZap, "Integrations"],
      ],
    ],
    ["System", [[Settings, "Administration"]]],
  ],
  10.6,
);
const LITE_KPIS: Kpi4 = [
  { label: "Assets", value: "42", note: "On the E2" },
  { label: "Need Care", value: "6", note: "Poor condition", tone: s.moderate },
  { label: "Open Jobs", value: "5", note: "In progress", tone: s.data },
  { label: "Running Late", value: "2", note: "Past due date", tone: s.heavy },
];

/** Latitude and longitude to the map panel's own space (120×194). */
const geo = (lat: number, lon: number): [number, number] => [
  Math.round(((lon - 100.1) * 27 + 3) * 10) / 10,
  Math.round(((6.75 - lat) * 27 + 24) * 10) / 10,
];
const geoPath = (points: [number, number][]) => `M${points.map((p) => geo(...p).join(" ")).join("L")}`;
// Peninsular Malaysia, simplified: down the west coast, up the east, back along the Thai border
const PENINSULA: [number, number][] = [
  [6.45, 100.13], [6.1, 100.3], [5.65, 100.36], [5.1, 100.38], [4.75, 100.6], [4.2, 100.6], [3.95, 100.75], [3.35, 101.2],
  [3, 101.3], [2.75, 101.48], [2.48, 101.82], [2.2, 102.2], [2, 102.55], [1.75, 102.95], [1.3, 103.45], [1.45, 103.8],
  [1.35, 104.2], [1.8, 104.1], [2.4, 103.86], [2.8, 103.52], [3.4, 103.46], [3.8, 103.4], [4.25, 103.5], [4.8, 103.46],
  [5.38, 103.2], [5.8, 102.62], [6.2, 102.12], [5.78, 101.95], [5.72, 101.6], [5.95, 101.1], [6.25, 100.86], [6.5, 100.72], [6.68, 100.3],
];
const LITE_LAND = `${geoPath(PENINSULA)}Z`;
// Expressways through the places in the app's own demo network
const LITE_E1 = geoPath([[6.48, 100.42], [6.15, 100.38], [5.82, 100.47], [5.31, 100.46], [4.85, 100.76], [4.54, 101.11], [4, 101.34], [3.68, 101.52], [3.32, 101.58], [3.21, 101.57]]);
const LITE_E2 = geoPath([[3.065, 101.706], [2.818, 101.798], [2.725, 101.938], [2.548, 102.048], [2.27, 102.283], [2.15, 102.73], [2.016, 103.066], [1.917, 103.183], [1.66, 103.6], [1.537, 103.657]]);
const LITE_E8 = geoPath([[3.232, 101.716], [3.41, 102.034], [3.448, 102.416], [3.585, 102.77], [3.807, 103.326], [4.233, 103.42], [4.8, 103.36], [5.33, 103.14]]);
const LITE_SHIELDS: [string, number, number][] = [
  ["E1", 5.05, 100.62],
  ["E8", 3.52, 102.6],
  ["E2", 1.98, 103.12],
];
const LITE_CITIES: [string, number, number][] = [
  ["Ipoh", 4.62, 101.24],
  ["Kuala Terengganu", 5.02, 101.6],
  ["Johor Bahru", 1.05, 103],
];

/** Stretches of the E2 in road order, as [length in km, state]. */
const LITE_ROUTE: { name: string; status: string; tone: string; stretches: [number, string][] }[] = [
  {
    name: "Northbound",
    status: "Work open on Seremban, Nilai",
    tone: s.moderate,
    stretches: [[30, s.smooth], [30, s.moderate], [25, s.smooth], [30, s.smooth], [22, s.smooth]],
  },
  {
    name: "Southbound",
    status: "Critical on Ayer Keroh, Jasin",
    tone: s.heavy,
    stretches: [[30, s.smooth], [30, s.smooth], [30, s.heavy], [30, s.moderate], [37, s.smooth]],
  },
];
/** Bar pieces laid end to end across the panel, 134 units wide with a 1.6 gap. */
const LITE_BARS = LITE_ROUTE.map(({ stretches }) => {
  const total = stretches.reduce((sum, [km]) => sum + km, 0);
  const unit = (134 - 1.6 * (stretches.length - 1)) / total;
  return stretches.map(([km, tone], i) => ({
    tone,
    x: 246 + stretches.slice(0, i).reduce((sum, [k]) => sum + k * unit + 1.6, 0),
    w: km * unit,
  }));
});
const LITE_WORK: { title: string; status: string; icon: LucideIcon; tone: string }[] = [
  { title: "Pavement breakup, Ayer Keroh", status: "In progress", icon: ChevronsUp, tone: s.heavyIcon },
  { title: "CCTV offline after storm", status: "Pending parts", icon: ChevronUp, tone: s.moderateIcon },
  { title: "Clear silted drainage inlet", status: "Assigned", icon: Equal, tone: s.navIcon },
];

/**
 * RoadMaster CMMS Lite's Network Map: the expressways with open work pinned to them, one highway
 * drawn as a route diagram by direction and stretch, and the work orders behind the colours. The
 * labels, places and jobs are the app's own demo network; the headline figures are illustrative
 * and the coast is simplified. Follows the theme like the sketches above.
 */
function CmmsLiteSketch() {
  const [px, py] = geo(2.27, 102.283);
  const [cx, cy] = geo(3.12, 101.65);
  const [ax, ay] = geo(3.807, 103.326);
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.volt} x="14" y="14" width="18" height="18" rx="5" />
      <path className={s.inkS} strokeWidth="1.5" strokeLinecap="round" d="M20.8 18.4L18.6 27.6M25.2 18.4L27.4 27.6M23 18.8v1.6M23 22.2v1.6M23 25.8v1.6" />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        RoadMaster
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        CMMS Lite for highway operators
      </text>
      <rect className={s.field} x="176" y="15" width="118" height="16" rx="8" />
      <Search className={s.navIcon} x={182} y={19.5} width={7} height={7} />
      <text className={s.label} x="193" y="25.2" fontSize="6">
        Road, asset or work order
      </text>
      <rect className={s.volt} x="300" y="15" width="88" height="16" rx="8" />
      <text className={s.ink} x="344" y="25.3" fontSize="6.4" textAnchor="middle">
        13 modules, one app
      </text>

      <Sidebar rows={LITE_ROWS} active="Network Map" />
      <Figures items={LITE_KPIS} />

      {/* Live map. The nested svg clips the land and roads to it. */}
      <rect className={s.sky} x="112" y="92" width="120" height="194" rx="8" />
      <svg x="112" y="92" width="120" height="194" viewBox="0 0 120 194">
        <path className={s.land} d={LITE_LAND} />
        {[LITE_E1, LITE_E8, LITE_E2].map((d) => (
          <g key={d}>
            <path className={s.casing} strokeWidth="4.6" d={d} />
            <path className={clsx(s.corridor, d === LITE_E2 ? s.accentS : s.dataS)} strokeWidth="2.4" d={d} />
            <path className={s.traffic} strokeWidth=".9" d={d} />
          </g>
        ))}
        {LITE_CITIES.map(([name, lat, lon]) => {
          const [x, y] = geo(lat, lon);
          return (
            <text key={name} className={s.label} x={x} y={y} fontSize="5">
              {name}
            </text>
          );
        })}
        {LITE_SHIELDS.map(([code, lat, lon]) => {
          const [x, y] = geo(lat, lon);
          return (
            <g key={code}>
              <rect className={s.shield} x={x - 6} y={y - 4} width="12" height="8" rx="2" />
              <text className={s.strong} x={x} y={y + 2} fontSize="5.4" fontWeight="600" textAnchor="middle">
                {code}
              </text>
            </g>
          );
        })}
        {/* A group of nearby items, an asset and the lane closure */}
        <circle className={s.cluster} cx={cx} cy={cy} r="7" />
        <text className={s.strong} x={cx} y={cy + 2.2} fontSize="6.4" fontWeight="600" textAnchor="middle">
          8
        </text>
        <rect className={clsx(s.moderate, s.dot)} x={ax - 3.4} y={ay - 3.4} width="6.8" height="6.8" rx="1.8" />
        <circle className={clsx(s.heavy, s.ping)} cx={px} cy={py} r="4" />
        <circle className={s.pin} cx={px} cy={py} r="5.4" />
        <path className={s.pinMark} strokeLinejoin="round" d={`M${px - 2} ${py - 0.2}l2 -2 2 2M${px - 2} ${py + 2.6}l2 -2 2 2`} />
        <g className={s.read}>
          <rect className={s.chip} x="5" y="154" width="66" height="22" rx="4" />
          <text className={s.strong} x="10" y="163" fontSize="6" fontWeight="600">
            Ayer Keroh
          </text>
          <text className={s.heavyText} x="10" y="171.4" fontSize="5.6">
            Lane closure, KM 149
          </text>
        </g>
      </svg>
      <rect className={s.osdBg} x="118" y="98" width="44" height="13" rx="4" />
      <circle className={clsx(s.rec, s.blink)} cx="125" cy="104.5" r="2.2" />
      <text className={s.osd} x="131" y="106.8" fontSize="6">
        Live Map
      </text>
      <circle className={s.markWork} cx="121" cy="279" r="2.2" />
      <text className={s.label} x="125.5" y="281" fontSize="5.4">
        Work
      </text>
      <rect className={s.markWork} x="143" y="276.8" width="4.4" height="4.4" rx="1.2" />
      <text className={s.label} x="150" y="281" fontSize="5.4">
        Asset
      </text>

      {/* Route diagram: each direction as a bar, one piece per stretch */}
      <rect className={s.aPanel} x="238" y="92" width="150" height="112" rx="8" />
      <text className={s.strong} x="246" y="105" fontSize="6.6" fontWeight="600">
        Route Overview
      </text>
      <text className={s.label} x="246" y="114" fontSize="5.8">
        E2, North-South Expressway Southern
      </text>
      {LITE_ROUTE.map(({ name, status, tone }, row) => {
        const y = 128 + row * 30;
        return (
          <g key={name}>
            <text className={s.strong} x="246" y={y} fontSize="6" fontWeight="600">
              {name}
            </text>
            <circle className={tone} cx={299} cy={y - 2} r="1.8" />
            <text className={s.label} x="303" y={y} fontSize="5.4">
              {status}
            </text>
            {LITE_BARS[row].map((bar, i) => (
              <g key={bar.x}>
                <rect className={clsx(bar.tone, s.barx)} style={delay(0.1 + i * 0.1)} x={bar.x} y={y + 5} width={bar.w} height="10" rx="2.5" />
                {bar.tone === s.heavy && <rect className={clsx(s.accentS, s.glow)} strokeWidth="1.2" x={bar.x - 1.2} y={y + 3.8} width={bar.w + 2.4} height="12.4" rx="3.4" />}
                <text className={s.plateText} x={bar.x + bar.w / 2} y={y + 12.2} fontSize="6" fontWeight="600" textAnchor="middle">
                  {i + 1}
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <text className={s.dim} x="246" y="183" fontSize="5.2">
        KM 0, Sungai Besi
      </text>
      <text className={s.dim} x="380" y="183" fontSize="5.2" textAnchor="end">
        KM 312, Johor Bahru
      </text>
      {(["Clear", "Work open", "Critical"] as const).map((label, i) => (
        <g key={label}>
          <rect className={[s.smooth, s.moderate, s.heavy][i]} x={[246, 273, 312][i]} y="193" width="6" height="3" rx="1.5" />
          <text className={s.label} x={[254, 281, 320][i]} y="196.6" fontSize="5.4">
            {label}
          </text>
        </g>
      ))}

      {/* The jobs behind the colours, most urgent first */}
      <rect className={s.aPanel} x="238" y="210" width="150" height="76" rx="8" />
      <text className={s.strong} x="246" y="222" fontSize="6.6" fontWeight="600">
        Work Orders
      </text>
      <circle className={clsx(s.rec, s.blink)} cx="379" cy="219.8" r="2" />
      {LITE_WORK.map(({ title, status, icon: PriorityIcon, tone }, i) => {
        const y = 227 + i * 18.4;
        return (
          <g key={title}>
            <rect className={s.field} x="243" y={y} width="140" height="15.6" rx="4" />
            {i === 0 && <rect className={clsx(s.accentS, s.glow)} x="243" y={y} width="140" height="15.6" rx="4" />}
            <PriorityIcon className={tone} x={246.5} y={y + 4.3} width={7} height={7} strokeWidth={3} />
            <text className={s.strong} x="256.5" y={y + 9.9} fontSize="5.8">
              {title}
            </text>
            <text className={s.label} x="379" y={y + 9.9} fontSize="5.2" textAnchor="end">
              {status}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- RecoAds ---------- */

const ADS_ROWS = navRows(
  [
    [
      "Advertiser",
      [
        [House, "Home"],
        [Megaphone, "Campaigns"],
        [Images, "Creatives"],
        [MonitorPlay, "Media & Screens"],
        [Calendar, "Bookings"],
        [ChartColumn, "Analytics"],
        [Wallet, "Billing & Wallet"],
      ],
    ],
    [
      "Account",
      [
        [Settings, "Profile & Settings"],
        [Palette, "Appearance"],
      ],
    ],
  ],
  16,
);
const ADS_KPIS: Kpi4 = [
  { label: "Screens", value: "168", note: "126 active", tone: s.smooth },
  { label: "Locations", value: "72", note: "Across Malaysia" },
  { label: "Live bookings", value: "42", note: "On air now", tone: s.data },
  { label: "To review", value: "21", note: "With owners", tone: s.moderate },
];
// Map space is 120×194. Streets first, then the rail lines the stations sit on.
const ADS_STREETS = "M-4 40L60 58L124 30M22 -4L34 90L16 198M-4 128L70 112L124 130M88 -4L82 84L104 198";
const ADS_LINES: [string, string][] = [
  [s.accentS, "M-4 66C22 70 34 88 52 90S82 84 92 104S104 150 124 166"],
  [s.dataS, "M58 -4C54 30 50 60 52 90S40 150 46 198"],
];
/** Screens near each other, as [x, y, how many]. */
const ADS_CLUSTERS: [number, number, number][] = [
  [26, 74, 6],
  [94, 110, 9],
  [45, 140, 4],
];
/** A screen's September: booked stretches as [first day, last day]. */
const ADS_SCREENS: { name: string; booked: [number, number][]; pick?: [number, number] }[] = [
  { name: "Concourse LCD", booked: [[1, 9], [25, 30]], pick: [12, 23] },
  { name: "Platform 01", booked: [[4, 16]] },
  { name: "Video wall", booked: [[1, 14], [15, 30]] },
];
const ADS_DAY = 92 / 30;
const ADS_STEPS: { label: string; who: string; icon: LucideIcon }[] = [
  { label: "Pay", who: "Advertiser", icon: Wallet },
  { label: "Review", who: "Media owner", icon: ClipboardCheck },
  { label: "Confirm", who: "Media owner", icon: Check },
  { label: "Live", who: "On screen", icon: MonitorPlay },
];

/**
 * RecoAds' Media & Screens: the map of screens, one location's dates with a free stretch picked,
 * and the steps the booking goes through. Labels and headline figures come from the app and its
 * simulated seed data; the map and the booked dates are illustrative. Follows the theme like the
 * sketches above.
 */
function RecoAdsSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.volt} x="14" y="14" width="18" height="18" rx="5" />
      <path className={s.inkS} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M18 18.5h10v6.5h-10zM23 25v3M20.5 28h5" />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        RecoAds
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        Digital billboard marketplace
      </text>
      <rect className={s.field} x="176" y="15" width="118" height="16" rx="8" />
      <Search className={s.navIcon} x={182} y={19.5} width={7} height={7} />
      <text className={s.label} x="193" y="25.2" fontSize="6">
        Screen, campaign or order
      </text>
      <rect className={s.volt} x="300" y="15" width="88" height="16" rx="8" />
      <text className={s.ink} x="344" y="25.3" fontSize="6.4" textAnchor="middle">
        3 workspaces
      </text>

      <Sidebar rows={ADS_ROWS} active="Media & Screens" />
      <Figures items={ADS_KPIS} />

      {/* Media map. The nested svg clips the streets to it. */}
      <rect className={s.ground} x="112" y="92" width="120" height="194" rx="8" />
      <svg x="112" y="92" width="120" height="194" viewBox="0 0 120 194">
        <path className={s.street} strokeWidth="3" d={ADS_STREETS} />
        {ADS_LINES.map(([tone, d]) => (
          <g key={d}>
            <path className={s.casing} strokeWidth="4.6" d={d} />
            <path className={clsx(s.corridor, tone)} strokeWidth="2.2" d={d} />
          </g>
        ))}
        {ADS_CLUSTERS.map(([x, y, count]) => (
          <g key={`${x}-${y}`}>
            <circle className={s.cluster} cx={x} cy={y} r="7" />
            <text className={s.strong} x={x} y={y + 2.2} fontSize="6.4" fontWeight="600" textAnchor="middle">
              {count}
            </text>
          </g>
        ))}
        {/* The chosen location */}
        <circle className={clsx(s.volt, s.ping)} cx="70" cy="87" r="5" />
        <rect className={clsx(s.volt, s.dot)} x="63.5" y="80.5" width="13" height="13" rx="3.6" />
        <MonitorPlay className={s.stepIcon} x={66.5} y={83.5} width={7} height={7} />
        <g className={s.read}>
          <rect className={s.chip} x="36" y="50" width="70" height="23" rx="4" />
          <text className={s.strong} x="41" y="59.4" fontSize="6" fontWeight="600">
            Bukit Bintang
          </text>
          <text className={s.label} x="41" y="68" fontSize="5.6">
            Concourse LCD, 50% full
          </text>
        </g>
      </svg>
      <rect className={s.osdBg} x="118" y="98" width="46" height="13" rx="4" />
      <text className={s.osd} x="141" y="106.8" fontSize="6" textAnchor="middle">
        Media map
      </text>

      {/* Dates: what is taken, and the free stretch being booked */}
      <rect className={s.aPanel} x="238" y="92" width="150" height="112" rx="8" />
      <text className={s.strong} x="246" y="105" fontSize="6.6" fontWeight="600">
        Bukit Bintang
      </text>
      <text className={s.label} x="380" y="105" fontSize="5.6" textAnchor="end">
        September
      </text>
      {[1, 10, 20, 30].map((day) => (
        <text key={day} className={s.dim} x={288 + (day - 0.5) * ADS_DAY} y="117" fontSize="5.2" textAnchor="middle">
          {day}
        </text>
      ))}
      {ADS_SCREENS.map(({ name, booked, pick }, row) => {
        const y = 122 + row * 17;
        return (
          <g key={name}>
            <text className={pick ? s.strong : s.label} x="246" y={y + 7.4} fontSize="5.4" fontWeight={pick ? 600 : 400}>
              {name}
            </text>
            <rect className={s.field} x="288" y={y} width="92" height="11" rx="3" />
            {booked.map(([from, to], i) => (
              <rect key={from} className={clsx(s.data, s.barx)} style={delay(0.1 + (row + i) * 0.1)} x={288 + (from - 1) * ADS_DAY + 0.8} y={y + 1.6} width={(to - from + 1) * ADS_DAY - 1.6} height="7.8" rx="2" />
            ))}
            {pick && (
              <>
                <rect className={clsx(s.volt, s.barx)} style={delay(0.5)} x={288 + (pick[0] - 1) * ADS_DAY} y={y + 1.6} width={(pick[1] - pick[0] + 1) * ADS_DAY} height="7.8" rx="2" />
                <rect className={clsx(s.accentS, s.glow)} strokeWidth="1.2" x={288 + (pick[0] - 1) * ADS_DAY - 1.4} y={y + 0.2} width={(pick[1] - pick[0] + 1) * ADS_DAY + 2.8} height="10.6" rx="3" />
              </>
            )}
          </g>
        );
      })}
      <rect className={s.data} x="246" y="178.4" width="6" height="3" rx="1.5" />
      <text className={s.label} x="254" y="182" fontSize="5.4">
        Booked
      </text>
      <rect className={s.volt} x="280" y="178.4" width="6" height="3" rx="1.5" />
      <text className={s.label} x="288" y="182" fontSize="5.4">
        Your dates
      </text>
      <text className={s.strong} x="246" y="196" fontSize="6" fontWeight="600">
        12 to 23 Sep is free
      </text>
      <rect className={s.volt} x="336" y="187" width="44" height="12.6" rx="4" />
      <text className={s.ink} x="358" y="195.4" fontSize="6" textAnchor="middle">
        Book screen
      </text>

      {/* The booking's path through the three workspaces */}
      <rect className={s.aPanel} x="238" y="210" width="150" height="76" rx="8" />
      <text className={s.strong} x="246" y="223" fontSize="6.6" fontWeight="600">
        Booking progress
      </text>
      <text className={s.label} x="380" y="223" fontSize="5.6" textAnchor="end">
        Paid, in review
      </text>
      <path className={s.aLine} strokeWidth="1.6" d="M262 245H364" />
      <path className={s.accentS} strokeWidth="1.6" d="M262 245H296" />
      {ADS_STEPS.map(({ label, who, icon: StepIcon }, i) => {
        const x = 262 + i * 34;
        const reached = i < 2;
        return (
          <g key={label}>
            {i === 1 && <circle className={clsx(s.accentS, s.glow)} strokeWidth="1.2" cx={x} cy="245" r="10" />}
            <circle className={reached ? s.volt : s.field} cx={x} cy="245" r="7.4" />
            <StepIcon className={reached ? s.stepIcon : s.navIcon} x={x - 3.5} y={241.5} width={7} height={7} />
            <text className={reached ? s.strong : s.label} x={x} y="264" fontSize="6" fontWeight="600" textAnchor="middle">
              {label}
            </text>
            <text className={s.label} x={x} y="272.4" fontSize="5" textAnchor="middle">
              {who}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const PLUS_ROWS = navRows(
  [
    ["Overview", [[LayoutDashboard, "Executive Overview"]]],
    [
      "Intelligence",
      [
        [Boxes, "Asset Intelligence"],
        [Radar, "Monitoring"],
        [TrendingUp, "Predictive"],
        [CalendarClock, "PM Intelligence"],
      ],
    ],
    [
      "Decision Support",
      [
        [MessagesSquare, "AI Advisor"],
        [LibraryBig, "Knowledge Base"],
        [ListChecks, "Action Centre"],
      ],
    ],
    ["Analytics", [[FileChartColumn, "Reports"]]],
    ["Administration", [[Settings2, "Integration & Config"]]],
  ],
  14.6,
);
const PLUS_KPIS: Kpi4 = [
  { label: "SLA compliance", value: "82%", note: "Target 90%", tone: s.moderate },
  { label: "Downtime", value: "2,238 h", note: "Up 3.6 times", tone: s.heavy },
  { label: "Maintenance cost", value: "RM 652K", note: "Up 56%", tone: s.moderate },
  { label: "Asset health", value: "88/100", note: "Good", tone: s.smooth },
];
/** Stations along the line. A bigger node means more downtime; `down` marks a critical detection. */
const PLUS_STATIONS: { name: string; r: number; down?: string }[] = [
  { name: "Tech Park", r: 4 },
  { name: "University", r: 4.6 },
  { name: "Garden City", r: 3.8 },
  { name: "Hospital", r: 8.4, down: "439 h down" },
  { name: "Central Station", r: 4.2 },
  { name: "Riverside", r: 6, down: "171 h down" },
  { name: "Market Square", r: 5.6 },
  { name: "Stadium", r: 4.6 },
  { name: "Harbour Gate", r: 9.4, down: "573 h down" },
  { name: "Airport Link", r: 4.6 },
  { name: "Industrial Park", r: 5.4 },
];
const stationX = (i: number) => 128 + i * 24.4;
/** Regions, centred over the stations they hold. */
const PLUS_REGIONS: [string, number][] = [
  ["North", stationX(1.5)],
  ["Central", stationX(5.5)],
  ["South", stationX(9)],
];
const PLUS_FACILITIES: { name: string; x: number; clear?: boolean }[] = [
  { name: "Northfield Depot", x: 124 },
  { name: "Control Centre", x: 196, clear: true },
  { name: "Data Centre", x: 262, clear: true },
  { name: "Southgate Depot", x: 321 },
];
/** Days of downtime per month, January to December. */
const PLUS_DOWNTIME = [14.1, 9.2, 10.5, 17.5, 12, 14.9, 14.1, 5.5, 11.3, 17.7, 14.5, 61.4];
const PLUS_DECISIONS: { title: string; why: string; cost: string }[] = [
  { title: "Restore RVS-TC-02", why: "Down 92 h in 30 days", cost: "RM 2,560" },
  { title: "Restore HBG-SWA-01", why: "6 devices failed within 26 h", cost: "RM 1,840" },
  { title: "Restore HSP-LFT-02", why: "Down 220 h in 30 days", cost: "RM 1,050" },
];

/**
 * CMMS Plus Intelligence's Executive Overview: the metro line with the sites in trouble, the month
 * downtime jumped, and the approvals waiting on the manager. Labels and figures come from the app
 * and its synthetic data (last 90 days to 31 December 2026). Follows the theme like the sketches above.
 */
function CmmsPlusSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.volt} x="14" y="14" width="18" height="18" rx="5" />
      <Activity className={s.stepIcon} x={18} y={18} width={10} height={10} />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        CMMS Plus Intelligence
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        Metro Line 3, demo data
      </text>
      <rect className={s.field} x="206" y="15" width="112" height="16" rx="8" />
      <Search className={s.navIcon} x={212} y={19.5} width={7} height={7} />
      <text className={s.label} x="223" y="25.2" fontSize="6">
        Assets, detections, actions
      </text>
      <rect className={s.volt} x="324" y="15" width="64" height="16" rx="8" />
      <text className={s.ink} x="356" y="25.3" fontSize="6.4" textAnchor="middle">
        Last 90 days
      </text>

      <Sidebar rows={PLUS_ROWS} active="Executive Overview" />
      <Figures items={PLUS_KPIS} />

      {/* Network status: stations on the line, depots and control sites below it */}
      <rect className={s.aPanel} x="112" y="92" width="276" height="92" rx="8" />
      <text className={s.strong} x="120" y="105" fontSize="6.6" fontWeight="600">
        Network status
      </text>
      <text className={s.heavyText} x="380" y="105" fontSize="6" fontWeight="600" textAnchor="end">
        3 sites need attention
      </text>
      {PLUS_REGIONS.map(([name, x]) => (
        <text key={name} className={s.dim} x={x} y="117" fontSize="5.4" textAnchor="middle">
          {name}
        </text>
      ))}
      <path className={s.aLine} strokeWidth="2.4" strokeLinecap="round" d={`M${stationX(0)} 134H${stationX(10)}`} />
      <path className={clsx(s.accentS, s.flow)} strokeWidth="1.2" strokeLinecap="round" d={`M${stationX(0)} 134H${stationX(10)}`} />
      {PLUS_STATIONS.map(({ name, r, down }, i) => {
        const x = stationX(i);
        return (
          <g key={name}>
            {down && <circle className={clsx(s.heavyS, s.glow)} fill="none" strokeWidth="1" cx={x} cy="134" r={r + 2.4} />}
            <g className={s.pop} style={delay(0.1 + i * 0.06)}>
              <circle className={clsx(s.site, down ? s.heavyS : s.moderateS)} cx={x} cy="134" r={r} />
              {down ? (
                <TriangleAlert className={s.heavyIcon} x={x - r * 0.55} y={134 - r * 0.6} width={r * 1.1} height={r * 1.1} />
              ) : (
                <Minus className={s.moderateIcon} x={x - 2.5} y={131.5} width={5} height={5} strokeWidth={4} />
              )}
            </g>
            {down && (
              <>
                <text className={s.strong} x={x} y="153" fontSize="5.8" fontWeight="600" textAnchor="middle">
                  {name}
                </text>
                <text className={s.label} x={x} y="160.4" fontSize="5.4" textAnchor="middle">
                  {down}
                </text>
              </>
            )}
          </g>
        );
      })}
      {PLUS_FACILITIES.map(({ name, x, clear }) => {
        const FacilityIcon = clear ? Check : Minus;
        return (
          <g key={name}>
            <circle className={clsx(s.site, clear ? s.smoothS : s.moderateS)} cx={x} cy="174" r="3.8" />
            <FacilityIcon className={clear ? s.smoothIcon : s.moderateIcon} x={x - 2.3} y={171.7} width={4.6} height={4.6} strokeWidth={4} />
            <text className={s.label} x={x + 7} y="176" fontSize="5.6">
              {name}
            </text>
          </g>
        );
      })}

      {/* Downtime by month, with the 90-day window picked out */}
      <rect className={s.aPanel} x="112" y="190" width="108" height="96" rx="8" />
      <text className={s.strong} x="120" y="203" fontSize="6.6" fontWeight="600">
        Downtime by month
      </text>
      {PLUS_DOWNTIME.map((days, i) => {
        const h = days * 0.82;
        const inWindow = i > 8;
        return <rect key={i} className={clsx(inWindow ? s.data : s.barOff, s.bar)} style={delay(0.1 + i * 0.05)} x={120 + i * 7.8} y={272 - h} width="6" height={h} rx="1.4" />;
      })}
      <text className={s.strong} x="202" y="226" fontSize="6" fontWeight="600" textAnchor="end">
        61 days
      </text>
      <text className={s.label} x="202" y="233.6" fontSize="5.4" textAnchor="end">
        in December
      </text>
      <text className={s.dim} x="120" y="280.4" fontSize="5.4">
        Jan
      </text>
      <text className={s.dim} x="212" y="280.4" fontSize="5.4" textAnchor="end">
        Dec
      </text>

      {/* Approvals waiting on the manager */}
      <rect className={s.aPanel} x="226" y="190" width="162" height="96" rx="8" />
      <text className={s.strong} x="234" y="203" fontSize="6.6" fontWeight="600">
        Decisions waiting on you
      </text>
      {PLUS_DECISIONS.map(({ title, why, cost }, i) => {
        const y = 215 + i * 18;
        return (
          <g key={title}>
            {i > 0 && <path className={s.aLine} strokeWidth=".6" d={`M234 ${y - 8}H380`} />}
            <TriangleAlert className={s.heavyIcon} x={234} y={y - 4} width={8} height={8} />
            <text className={s.strong} x="247" y={y} fontSize="6" fontWeight="600">
              {title}
            </text>
            <text className={s.label} x="247" y={y + 7} fontSize="5.4">
              {why}
            </text>
            <text className={s.strong} x="380" y={y + 2.6} fontSize="6" fontWeight="600" textAnchor="end">
              {cost}
            </text>
          </g>
        );
      })}
      <text className={s.label} x="234" y="276" fontSize="5.6">
        14 approvals worth RM 135,830
      </text>
      <rect className={s.volt} x="336" y="267.4" width="44" height="12.6" rx="4" />
      <text className={s.ink} x="358" y="275.8" fontSize="6" textAnchor="middle">
        Review all
      </text>
    </svg>
  );
}

const AERO_ROWS = navRows(
  [
    ["Emergency", [[Siren, "Emergency Board"]]],
    [
      "Operations",
      [
        [LayoutDashboard, "Command Centre"],
        [Target, "Missions"],
        [PlaneTakeoff, "Movement Board"],
        [Bell, "Alerts"],
      ],
    ],
    ["Tracking", [[Navigation, "Aircraft Tracking"]]],
    ["Environment", [[CloudSun, "Weather"]]],
    [
      "Assets",
      [
        [Plane, "Aircraft"],
        [Wrench, "Maintenance"],
      ],
    ],
    [
      "Management",
      [
        [Users, "Personnel"],
        [ChartColumn, "Reports"],
      ],
    ],
  ],
  12.2,
);
const AERO_KPIS: Kpi4 = [
  { label: "Active missions", value: "4", note: "6 planned", tone: s.data },
  { label: "Aircraft ready", value: "18/23", note: "2 not ready", tone: s.heavy },
  { label: "Drones ready", value: "34/38", note: "1 not ready", tone: s.moderate },
  { label: "Active alerts", value: "10", note: "Open now", tone: s.moderate },
];
/** Latitude and longitude to the whole scene's space, with both halves of Malaysia in the map panel. */
const aeroGeo = (lat: number, lon: number): [number, number] => [
  Math.round((120 + (lon - 99.8) * 13.2) * 10) / 10,
  Math.round((99 + (7.2 - lat) * 13.2) * 10) / 10,
];
const aeroPath = (points: [number, number][]) => `M${points.map((p) => aeroGeo(...p).join(" ")).join("L")}Z`;
// Sarawak and Sabah (with Brunei), simplified: along the north coast, then back down the land border
const BORNEO: [number, number][] = [
  [2.08, 109.65], [1.7, 110.3], [1.6, 111], [2.4, 111.35], [2.9, 112.5], [3.2, 113.05], [4, 113.8], [4.6, 114.1], [5, 115], [5.6, 115.6],
  [6.2, 116.1], [7, 116.75], [6.9, 117.2], [6.4, 117.7], [5.9, 118.1], [5.4, 119.2], [5, 118.3], [4.3, 118.6], [4.2, 117.6], [4.35, 116.5],
  [4.3, 115.8], [3.5, 115.6], [2.9, 115.1], [2, 114.7], [1.4, 113.5], [1.5, 112.2], [1, 111.5], [0.95, 110.5], [1.3, 109.9],
];
const AERO_LAND = [aeroPath(PENINSULA), aeroPath(BORNEO)];
/** Bases, as [latitude, longitude]. */
const AERO_BASES: [number, number][] = [
  [3.13, 101.55],
  [4.57, 101.09],
  [3.78, 103.21],
  [6.19, 100.4],
  [5.9, 118.06],
  [1.48, 110.34],
  [4.32, 113.99],
];
const AERO_MISSIONS: [number, number][] = [
  [6.34, 100.31],
  [3.16, 101.71],
  [1.55, 110.42],
];
const [HELI_X, HELI_Y] = aeroGeo(5.94, 116.05);
const AERO_CAUSES: { title: string; status: string; tone: string }[] = [
  { title: "100-hour inspection", status: "Overdue", tone: s.heavy },
  { title: "Hydraulic pressure fault", status: "Investigating", tone: s.moderate },
];
const AERO_EFFECTS: { title: string; status: string; icon: LucideIcon; tone: string }[] = [
  { title: "Work order", status: "Critical, in progress", icon: Wrench, tone: s.heavyIcon },
  { title: "Alert", status: "Aircraft grounded", icon: Bell, tone: s.moderateIcon },
  { title: "Coastal mission", status: "Delayed", icon: Target, tone: s.moderateIcon },
];

/**
 * AirMaster AerOps' Command Centre told through its main demo story: one grounded helicopter, why it
 * can't fly and what that holds up. Labels, figures, bases and statuses come from the app's fictional
 * data; the coast is simplified and the client isn't named. Follows the theme like the sketches above.
 */
function AirMasterSketch() {
  return (
    <svg className={s.scene} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className={s.aBg} x="-400" y="-200" width="1200" height="700" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} className={s.aGrid} d={`M${-400 + i * 40} -200V500M-400 ${-180 + i * 30}H800`} />
      ))}

      {/* App bar */}
      <rect className={s.volt} x="14" y="14" width="18" height="18" rx="5" />
      <Plane className={s.stepIcon} x={18} y={18} width={10} height={10} />
      <text className={s.title} x="38" y="22.5" fontSize="9.5">
        AirMaster AerOps
      </text>
      <text className={s.label} x="38" y="32" fontSize="6.2">
        Air operations, fictional data
      </text>
      <rect className={s.field} x="196" y="15" width="122" height="16" rx="8" />
      <Search className={s.navIcon} x={202} y={19.5} width={7} height={7} />
      <text className={s.label} x="213" y="25.2" fontSize="6">
        Mission, aircraft or work order
      </text>
      <rect className={s.volt} x="324" y="15" width="64" height="16" rx="8" />
      <text className={s.ink} x="356" y="25.3" fontSize="6.4" textAnchor="middle">
        9 roles
      </text>

      <Sidebar rows={AERO_ROWS} active="Command Centre" />
      <Figures items={AERO_KPIS} />

      {/* Bases and missions, with the grounded helicopter picked out */}
      <rect className={s.ground} x="112" y="92" width="276" height="96" rx="8" />
      {AERO_LAND.map((d) => (
        <path key={d} className={s.land} d={d} />
      ))}
      {AERO_BASES.map(([lat, lon]) => {
        const [x, y] = aeroGeo(lat, lon);
        return <circle key={`${lat}-${lon}`} className={s.station} cx={x} cy={y} r="2.6" />;
      })}
      {AERO_MISSIONS.map(([lat, lon], i) => {
        const [x, y] = aeroGeo(lat, lon);
        return (
          <g key={`${lat}-${lon}`}>
            <circle className={clsx(s.data, s.ping)} style={{ animationDelay: `${i * 0.5}s` }} cx={x} cy={y} r="2.4" />
            <circle className={clsx(s.data, s.dot)} cx={x} cy={y} r="3.2" />
          </g>
        );
      })}
      <circle className={clsx(s.heavyS, s.glow)} fill="none" strokeWidth="1.2" cx={HELI_X} cy={HELI_Y} r="9" />
      <circle className={clsx(s.heavy, s.dot)} cx={HELI_X} cy={HELI_Y} r="6" />
      <Plane className={s.onTone} x={HELI_X - 3.5} y={HELI_Y - 3.5} width={7} height={7} />
      <rect className={s.chip} x={HELI_X - 84} y={HELI_Y - 11} width="70" height="22" rx="4" />
      <text className={s.strong} x={HELI_X - 78} y={HELI_Y - 1.8} fontSize="6.2" fontWeight="600">
        Heli 04
      </text>
      <text className={s.heavyText} x={HELI_X - 78} y={HELI_Y + 6.6} fontSize="5.6">
        Grounded at base
      </text>
      <circle className={s.data} cx="198" cy="179" r="2.2" />
      <text className={s.label} x="203" y="181" fontSize="5.4">
        Mission
      </text>
      <circle className={s.station} cx="230" cy="179" r="2.2" />
      <text className={s.label} x="235" y="181" fontSize="5.4">
        Base
      </text>

      {/* Why it can't fly */}
      <rect className={s.aPanel} x="112" y="194" width="130" height="92" rx="8" />
      <text className={s.strong} x="120" y="207" fontSize="6.6" fontWeight="600">
        Heli 04
      </text>
      <text className={s.heavyText} x="234" y="207" fontSize="6" fontWeight="600" textAnchor="end">
        Not ready
      </text>
      {AERO_CAUSES.map(({ title, status, tone }, i) => {
        const y = 215 + i * 24;
        return (
          <g key={title}>
            <rect className={s.field} x="120" y={y} width="114" height="20" rx="4" />
            <rect className={tone} x="120" y={y + 4} width="1.8" height="12" rx=".9" />
            <text className={s.strong} x="127" y={y + 8.6} fontSize="5.8" fontWeight="600">
              {title}
            </text>
            <text className={s.label} x="127" y={y + 16} fontSize="5.4">
              {status}
            </text>
          </g>
        );
      })}
      <text className={s.label} x="120" y="274" fontSize="5.6">
        106.5 flying hours since inspection
      </text>

      {/* What that holds up */}
      <path className={clsx(s.accentS, s.flow)} strokeWidth="1.4" strokeLinecap="round" d="M242 240H258" />
      <rect className={s.aPanel} x="258" y="194" width="130" height="92" rx="8" />
      <text className={s.strong} x="266" y="207" fontSize="6.6" fontWeight="600">
        What it affects
      </text>
      {AERO_EFFECTS.map(({ title, status, icon: EffectIcon, tone }, i) => {
        const y = 223 + i * 22;
        return (
          <g key={title} className={s.pop} style={delay(0.2 + i * 0.15)}>
            <rect className={s.field} x="266" y={y - 7} width="15" height="15" rx="4" />
            <EffectIcon className={tone} x={269.5} y={y - 3.5} width={8} height={8} />
            <text className={s.strong} x="287" y={y - 0.6} fontSize="6" fontWeight="600">
              {title}
            </text>
            <text className={s.label} x="287" y={y + 6.8} fontSize="5.4">
              {status}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Sketches that follow the site theme; the rest always draw a dark screen. */
export const THEMED_SKETCHES: ReadonlySet<SketchKind> = new Set(["anpr", "nitmc", "roadperfect", "isobar", "cmms-rail", "road-cmms-lite", "recoads", "cmms-plus", "airmaster"]);

const SKETCHES: Record<SketchKind, () => ReactNode> = {
  table: TableSketch,
  periods: PeriodsSketch,
  line: LineSketch,
  map: MapSketch,
  anpr: AnprSketch,
  nitmc: NitmcSketch,
  roadperfect: RoadPerfectSketch,
  isobar: IsobarSketch,
  "cmms-rail": RailCmmsSketch,
  "road-cmms-lite": CmmsLiteSketch,
  recoads: RecoAdsSketch,
  "cmms-plus": CmmsPlusSketch,
  airmaster: AirMasterSketch,
};

/** Animated stand-in for a project screenshot. */
export function Sketch({ kind }: { kind: SketchKind }) {
  const Component = SKETCHES[kind];
  return <Component />;
}
