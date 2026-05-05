"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Boxes,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Factory,
  FileText,
  Flame,
  Gamepad2,
  Globe2,
  HardDrive,
  Landmark,
  Layers3,
  Lock,
  Menu,
  Network,
  Newspaper,
  PlayCircle,
  RadioTower,
  Server,
  ShieldCheck,
  Sparkles,
  Store,
  Video,
  Search,
  X,
  Zap
} from "lucide-react";

type HeroSlide = {
  eyebrow: string;
  title: string;
  description: string;
  primary: string;
  secondary: string;
  chips: string[];
  stats: Array<{ value: string; label: string }>;
};

type IconItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags?: string[];
};

type Solution = {
  name: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  points: string[];
  metrics: Array<{ value: string; label: string }>;
};

const navLinks = [
  "产品与服务",
  "解决方案",
  "定价",
  "文档",
  "云市场",
  "开发者",
  "了解Dragon Cloud",
  "招标公告"
];

const navTargets: Record<string, string> = {
  产品与服务: "#产品",
  解决方案: "#解决方案",
  定价: "#定价",
  文档: "#resources",
  云市场: "#产品",
  开发者: "#resources",
  "了解Dragon Cloud": "#resources",
  招标公告: "#合作伙伴"
};

const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Dragon Cloud Elastic Compute",
    title: "面向关键业务的高性能云服务器",
    description:
      "以稳定算力、弹性网络和多可用区容灾承载核心系统，分钟级交付企业云资源。",
    primary: "免费试用",
    secondary: "查看云服务器",
    chips: ["99.99% 可用性", "秒级扩容", "国产化适配"],
    stats: [
      { value: "60+", label: "全球可用区" },
      { value: "3ms", label: "同城低时延" },
      { value: "24/7", label: "专家响应" }
    ]
  },
  {
    eyebrow: "Dragon Cloud AI Fabric",
    title: "一站式 AI 智算云，加速模型训练与推理",
    description:
      "融合 GPU 裸金属、向量数据库、数据湖和模型服务，帮助团队把 AI 应用更快推向生产。",
    primary: "预约智算方案",
    secondary: "了解 AI 产品",
    chips: ["万卡调度", "模型托管", "数据闭环"],
    stats: [
      { value: "42%", label: "训练成本优化" },
      { value: "PB", label: "级数据湖" },
      { value: "8K", label: "并发推理节点" }
    ]
  },
  {
    eyebrow: "Dragon Cloud Secure Edge",
    title: "全球加速与安全防护一体化",
    description:
      "覆盖边缘节点、DDoS 清洗、WAF、零信任访问与内容分发，让业务离用户更近，也更安全。",
    primary: "体验全球加速",
    secondary: "查看安全体系",
    chips: ["边缘节点", "高防清洗", "零信任"],
    stats: [
      { value: "180Tbps", label: "防护容量" },
      { value: "900+", label: "边缘节点" },
      { value: "50ms", label: "全球访问优化" }
    ]
  }
];

const productGroups: IconItem[] = [
  {
    icon: Sparkles,
    title: "热门产品",
    description: "云服务器、对象存储、云数据库、CDN 与企业安全套件。",
    tags: ["ECS", "OSS", "RDS"]
  },
  {
    icon: Server,
    title: "计算",
    description: "弹性云主机、裸金属、GPU 云服务器和专有宿主机。",
    tags: ["弹性", "GPU", "裸金属"]
  },
  {
    icon: Boxes,
    title: "容器",
    description: "托管 Kubernetes、镜像仓库、服务网格与 Serverless 容器。",
    tags: ["K8s", "镜像", "服务网格"]
  },
  {
    icon: HardDrive,
    title: "存储",
    description: "对象存储、云硬盘、文件存储、归档存储和备份容灾。",
    tags: ["对象", "文件", "归档"]
  },
  {
    icon: Network,
    title: "网络",
    description: "VPC、负载均衡、NAT 网关、专线接入和云企业网。",
    tags: ["VPC", "SLB", "专线"]
  },
  {
    icon: Database,
    title: "数据库",
    description: "MySQL、PostgreSQL、Redis、ClickHouse 与数据库自治服务。",
    tags: ["RDS", "Redis", "自治"]
  },
  {
    icon: Layers3,
    title: "大数据",
    description: "数据湖、实时计算、湖仓分析和可视化数据开发平台。",
    tags: ["湖仓", "实时", "BI"]
  },
  {
    icon: ShieldCheck,
    title: "安全",
    description: "DDoS 高防、WAF、主机安全、密钥管理与合规审计。",
    tags: ["WAF", "DDoS", "审计"]
  },
  {
    icon: PlayCircle,
    title: "CDN 与视频",
    description: "全球 CDN、直播、点播、媒体处理与低延迟分发。",
    tags: ["CDN", "直播", "点播"]
  },
  {
    icon: BrainCircuit,
    title: "AI",
    description: "智算集群、模型训练、向量检索、MaaS 和 AI Agent 平台。",
    tags: ["GPU", "MaaS", "Agent"]
  }
];

const trials: IconItem[] = [
  {
    icon: Cloud,
    title: "弹性云服务器 Dragon ECS",
    description: "2 核 4G 试用规格，适合网站、开发测试和轻量业务上云。",
    tags: ["30 天", "一键部署"]
  },
  {
    icon: Store,
    title: "对象存储 Dragon OSS",
    description: "海量非结构化数据存储，支持静态站点、备份和内容分发。",
    tags: ["50GB", "跨区复制"]
  },
  {
    icon: Database,
    title: "云数据库 Dragon RDS",
    description: "托管 MySQL 高可用实例，内置备份、监控和读写分离能力。",
    tags: ["7 天", "自动备份"]
  },
  {
    icon: Zap,
    title: "Serverless Spark",
    description: "免运维提交分析任务，按量计费，适合数据探索与周期报表。",
    tags: ["按量", "免集群"]
  }
];

const pricingCards: IconItem[] = [
  {
    icon: Zap,
    title: "按量付费",
    description: "适合弹性业务和短周期验证，资源随用随开，按实际消耗结算。",
    tags: ["秒级计费", "随时释放"]
  },
  {
    icon: BadgeCheck,
    title: "包年包月",
    description: "适合长期稳定负载，提供更优折扣和容量规划建议。",
    tags: ["长期折扣", "预算可控"]
  },
  {
    icon: Lock,
    title: "企业合约",
    description: "面向集团客户和专属云项目，支持资源池、SLA 与专家服务组合。",
    tags: ["专属方案", "SLA 保障"]
  }
];

const solutions: Solution[] = [
  {
    name: "AI 智算",
    icon: Cpu,
    headline: "从数据准备到模型服务的全链路 AI 云底座",
    description:
      "提供 GPU 资源池、训练调度、模型仓库、向量检索和推理网关，覆盖大模型训练、企业知识库和智能客服场景。",
    points: ["异构 GPU 集群统一调度", "数据湖与特征平台打通", "模型灰度发布与弹性推理"],
    metrics: [
      { value: "10K+", label: "加速卡托管" },
      { value: "30%", label: "资源闲置降低" }
    ]
  },
  {
    name: "智能制造",
    icon: Factory,
    headline: "工业现场、云边协同与经营系统统一上云",
    description:
      "用边缘节点接入产线数据，在云上承载 MES、质检 AI、数字孪生和供应链协同。",
    points: ["边缘网关就近采集", "工业视觉模型托管", "核心系统多活容灾"],
    metrics: [
      { value: "5ms", label: "边缘响应" },
      { value: "99.95%", label: "平台可用性" }
    ]
  },
  {
    name: "企业服务",
    icon: Building2,
    headline: "为 SaaS 与集团 IT 提供稳定、合规、可观测的云平台",
    description:
      "覆盖微服务改造、企业账号体系、日志监控、数据库托管和等保合规建设。",
    points: ["多租户资源隔离", "统一身份与权限治理", "全链路日志与告警"],
    metrics: [
      { value: "40%", label: "发布效率提升" },
      { value: "7x24", label: "专家保障" }
    ]
  },
  {
    name: "互联网",
    icon: Globe2,
    headline: "应对高并发增长的弹性架构与全球分发",
    description:
      "基于容器、CDN、数据库缓存和流量调度，支撑活动峰值、内容分发和快速迭代。",
    points: ["分钟级资源扩缩容", "边缘缓存智能刷新", "全局流量调度"],
    metrics: [
      { value: "12x", label: "峰值弹性" },
      { value: "900+", label: "边缘节点" }
    ]
  },
  {
    name: "游戏",
    icon: Gamepad2,
    headline: "高并发、低延迟、强防护的游戏云解决方案",
    description:
      "覆盖开服部署、全球同服、实时语音、反作弊数据分析和攻击防护。",
    points: ["开服模板自动化", "全球同服网络优化", "高防与 WAF 联动"],
    metrics: [
      { value: "45%", label: "部署周期缩短" },
      { value: "Tbps", label: "级高防清洗" }
    ]
  },
  {
    name: "视频",
    icon: Video,
    headline: "从采集、处理到分发的一体化视频云",
    description:
      "提供直播、点播、转码、审核、低延迟分发和实时互动能力。",
    points: ["多码率智能转码", "内容安全审核", "低延迟直播链路"],
    metrics: [
      { value: "4K", label: "超清转码" },
      { value: "<2s", label: "直播延迟" }
    ]
  },
  {
    name: "政企",
    icon: Landmark,
    headline: "可信云基础设施与合规治理能力",
    description:
      "面向政企专属云、混合云和信创改造，提供分级保护、安全审计和本地化交付支持。",
    points: ["专属资源池部署", "合规审计与态势感知", "信创软硬件适配"],
    metrics: [
      { value: "4A", label: "安全治理" },
      { value: "ISO", label: "体系认证" }
    ]
  }
];

const customers = [
  {
    name: "星河智造",
    field: "高端制造",
    quote:
      "Dragon Cloud 帮我们把质检 AI 和生产系统统一到云边架构，产线异常发现速度显著提升。",
    result: "质检模型上线周期缩短 55%"
  },
  {
    name: "北境互动",
    field: "游戏出海",
    quote:
      "全球节点和高防联动让大促开服更稳，研发团队可以把精力放回玩法迭代。",
    result: "跨区访问延迟降低 38%"
  },
  {
    name: "青曜数据",
    field: "企业 SaaS",
    quote:
      "容器平台、数据库和可观测体系组合后，多租户交付变得更标准，也更容易扩展。",
    result: "客户环境交付效率提升 3 倍"
  }
];

const resources = [
  {
    icon: Newspaper,
    title: "Dragon Cloud 发布安全边缘网络 2.0",
    meta: "产品动态",
    description: "新增智能清洗、Bot 管理和 API 安全策略编排。"
  },
  {
    icon: BookOpen,
    title: "云服务器迁移最佳实践",
    meta: "技术文档",
    description: "覆盖评估、镜像迁移、压测验证和业务切流。"
  },
  {
    icon: FileText,
    title: "AI 智算成本优化白皮书",
    meta: "资源下载",
    description: "从资源池、队列调度和推理压缩拆解成本模型。"
  }
];

const partners: IconItem[] = [
  {
    icon: Network,
    title: "渠道合作",
    description: "与区域服务商、云代理商共同拓展企业上云和行业解决方案交付。"
  },
  {
    icon: Layers3,
    title: "技术生态",
    description: "联合数据库、安全、AI、低代码和运维厂商构建可复用方案。"
  },
  {
    icon: ShieldCheck,
    title: "服务伙伴",
    description: "为迁移、运维、等保、容灾和专项优化提供认证交付体系。"
  }
];

function DragonLogo() {
  return (
    <a className="brand" href="#" aria-label="Dragon Cloud 首页">
      <svg className="brand-mark" viewBox="0 0 64 64" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="dragonMark" x1="10" x2="56" y1="10" y2="58">
            <stop stopColor="#0f67ff" />
            <stop offset="0.52" stopColor="#00b8d9" />
            <stop offset="1" stopColor="#ff4f3f" />
          </linearGradient>
        </defs>
        <path
          d="M47 16c-6-5-16-6-24-1-8 4-12 12-10 21 2 10 11 17 22 17h7c7 0 12-5 12-11 0-5-4-10-9-11 0-4-2-8-5-10"
          fill="none"
          stroke="url(#dragonMark)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
        <path
          d="M43 15l9-3-3 9M22 31c4-7 12-10 20-7M22 39h27M16 36c-6 0-9 3-9 8 0 5 4 8 10 8h28"
          fill="none"
          stroke="url(#dragonMark)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        />
        <circle cx="43" cy="27" r="2.8" fill="#ff4f3f" />
        <path
          d="M9 18h7M5 25h8M9 48H4"
          stroke="#10b981"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <span>
        <strong>Dragon Cloud</strong>
        <small>企业级云计算</small>
      </span>
    </a>
  );
}

function DragonMotionLayer() {
  const flightPath =
    "M1180 156 C1040 72 895 122 792 224 C684 331 638 386 760 456 C884 528 1046 520 1172 386";

  return (
    <div className="dragon-motion-layer" aria-hidden="true">
      <svg
        className="dragon-motion-svg"
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="dragonFlightGradient" x1="620" x2="1190" y1="120" y2="520">
            <stop stopColor="#ff6a4a" />
            <stop offset="0.34" stopColor="#56e0ff" />
            <stop offset="0.72" stopColor="#10b981" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <filter id="dragonGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              result="glow"
              type="matrix"
              values="0 0 0 0 0.05 0 0 0 0 0.6 0 0 0 0 1 0 0 0 0.9 0"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path id="dragon-flight-path" d={flightPath} fill="none" />
        <path className="dragon-network-line line-a" d="M720 130 C850 190 975 206 1118 168" />
        <path className="dragon-network-line line-b" d="M684 500 C820 414 1008 458 1160 312" />
        <path className="dragon-network-line line-c" d="M790 250 C905 338 1010 340 1190 270" />
        <path className="dragon-body dragon-body-shadow" d={flightPath} />
        <path className="dragon-body dragon-body-core" d={flightPath} />
        <path
          className="dragon-body dragon-body-accent"
          d="M1128 212 C1018 194 940 238 874 306 C812 369 792 398 858 432 C930 470 1016 462 1092 408"
        />

        <g className="moving-dragon-head">
          <animateMotion dur="12s" repeatCount="indefinite" rotate="auto" path={flightPath} />
          <path
            className="dragon-head-shell"
            d="M-24 -12 C-6 -35 30 -29 42 -6 C27 -2 18 9 15 27 C0 20 -14 11 -24 -12 Z"
          />
          <path className="dragon-horn" d="M14 -21 L26 -42 L28 -17 M-1 -20 L-7 -37 L11 -23" />
          <path className="dragon-whisker" d="M29 4 C52 2 66 13 75 28 M25 14 C48 23 54 40 61 58" />
          <circle className="dragon-eye" cx="19" cy="-6" r="3.6" />
        </g>

        <circle className="energy-dot dot-a" r="4">
          <animateMotion dur="7s" begin="-1.2s" repeatCount="indefinite" path={flightPath} />
        </circle>
        <circle className="energy-dot dot-b" r="3">
          <animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" path={flightPath} />
        </circle>
        <circle className="energy-dot dot-c" r="5">
          <animateMotion dur="11s" begin="-7s" repeatCount="indefinite" path={flightPath} />
        </circle>
      </svg>
    </div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSolution, setActiveSolution] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[activeSlide];
  const solution = solutions[activeSolution];
  const activeSolutionIcon = useMemo(() => solution.icon, [solution]);
  const ActiveSolutionIcon = activeSolutionIcon;

  return (
    <main className="site-shell">
      <header className="site-header">
        <nav className="nav-bar" aria-label="主导航">
          <DragonLogo />
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? "关闭导航" : "打开导航"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
            {navLinks.map((item) => (
              <a key={item} href={navTargets[item]}>
                {item}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="search-action" href="#resources" aria-label="搜索">
              <Search size={21} aria-hidden="true" />
            </a>
            <a className="language-action" href="#resources" aria-label="语言切换">
              <span>中</span>
              <small>EN</small>
            </a>
            <a className="header-link" href="/console">
              控制台
            </a>
            <a className="header-link" href="#resources">
              备案
            </a>
            <a className="login-link" href="#trials">
              登录
            </a>
            <span className="divider" aria-hidden="true">
              |
            </span>
            <a className="login-link" href="#trials">
              注册
            </a>
          </div>
        </nav>
      </header>

      <section className="hero" aria-label="Dragon Cloud 首页首屏">
        <Image
          className="hero-image"
          src="/assets/hero-dragon-cloud.png"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-overlay" />
        <DragonMotionLayer />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{slide.eyebrow}</p>
            <h1 key={activeSlide} className="hero-title" aria-label={slide.title}>
              {Array.from(slide.title).map((char, index) => (
                <span
                  aria-hidden="true"
                  className="title-char"
                  key={`${slide.title}-${index}-${char}`}
                  style={{ "--char-index": index } as CSSProperties}
                >
                  {char === " " ? "\u00a0" : char}
                </span>
              ))}
            </h1>
            <p className="hero-description">{slide.description}</p>
            <div className="hero-chips" aria-label="核心能力">
              {slide.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a className="primary-cta" href="#trials">
                {slide.primary}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="secondary-cta" href="#产品">
                {slide.secondary}
              </a>
            </div>
          </div>

          <aside className="hero-console" aria-label="云平台实时概览">
            <div className="console-header">
              <span>Dragon Cloud Control Plane</span>
              <span className="status-dot">Live</span>
            </div>
            <div className="console-grid">
              {slide.stats.map((stat) => (
                <div key={stat.label} className="metric-tile">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="network-card">
              <div>
                <span>Dragon Fabric</span>
                <strong>多云骨干网络</strong>
              </div>
              <RadioTower size={26} aria-hidden="true" />
            </div>
          </aside>
        </div>
        <div className="hero-switcher" aria-label="Hero 轮播切换">
          {heroSlides.map((item, index) => (
            <button
              key={item.eyebrow}
              className={index === activeSlide ? "is-active" : ""}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`切换到 ${item.title}`}
            />
          ))}
        </div>
      </section>

      <section className="section product-section" id="产品">
        <div className="section-heading">
          <p className="eyebrow">Product Portfolio</p>
          <h2>覆盖企业上云全生命周期的产品矩阵</h2>
          <p>
            从基础设施到 AI 平台，从数据服务到安全合规，Dragon Cloud 让核心业务用统一架构持续扩展。
          </p>
        </div>
        <div className="product-grid">
          {productGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="product-card" key={group.title}>
                <div className="card-icon">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-row">
                  {group.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="trial-band" id="trials">
        <div className="trial-copy">
          <p className="eyebrow">Free Trial</p>
          <h2>热门云产品即刻试用</h2>
          <p>用真实资源验证业务架构，配套迁移评估、成本测算和上云顾问支持。</p>
        </div>
        <div className="trial-grid">
          {trials.map((trial) => {
            const Icon = trial.icon;
            return (
              <article className="trial-card" key={trial.title}>
                <Icon size={24} aria-hidden="true" />
                <h3>{trial.title}</h3>
                <p>{trial.description}</p>
                <div className="tag-row">
                  {trial.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href="#trials">
                  立即开通
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section pricing-section" id="定价">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2>灵活计费，匹配不同阶段的云资源使用</h2>
          </div>
          <p>支持试用、按量、预付费和企业合约，让研发验证、稳定生产和专属项目都有合适的成本模型。</p>
        </div>
        <div className="pricing-grid">
          {pricingCards.map((card) => {
            const Icon = card.icon;
            return (
              <article className="pricing-card" key={card.title}>
                <Icon size={24} aria-hidden="true" />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="tag-row">
                  {card.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section solutions-section" id="解决方案">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Solutions</p>
            <h2>面向行业场景的云原生解决方案</h2>
          </div>
          <p>
            Dragon Cloud 将计算、网络、安全、数据与专家服务组合为可落地的行业云方案。
          </p>
        </div>

        <div className="solution-layout">
          <div className="solution-tabs" role="tablist" aria-label="行业解决方案">
            {solutions.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  className={index === activeSolution ? "is-active" : ""}
                  type="button"
                  role="tab"
                  aria-selected={index === activeSolution}
                  onClick={() => setActiveSolution(index)}
                >
                  <Icon size={18} aria-hidden="true" />
                  {item.name}
                </button>
              );
            })}
          </div>

          <article className="solution-panel">
            <div className="solution-icon">
              <ActiveSolutionIcon size={32} aria-hidden="true" />
            </div>
            <div className="solution-content">
              <h3>{solution.headline}</h3>
              <p>{solution.description}</p>
              <ul>
                {solution.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="solution-metrics">
              {solution.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section story-section">
        <div className="section-heading">
          <p className="eyebrow">Customer Stories</p>
          <h2>客户正在 Dragon Cloud 上构建下一代业务</h2>
        </div>
        <div className="story-grid">
          {customers.map((customer) => (
            <article className="story-card" key={customer.name}>
              <span>{customer.field}</span>
              <h3>{customer.name}</h3>
              <p>{customer.quote}</p>
              <strong>{customer.result}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="infra-band">
        <div className="infra-copy">
          <p className="eyebrow">Trusted Infrastructure</p>
          <h2>全球基础设施与可信合规能力</h2>
          <p>
            覆盖多地域资源池、跨区灾备、云边协同和安全合规体系，让企业在增长中保持稳定。
          </p>
          <div className="cert-row">
            {["ISO 27001", "等保三级", "可信云", "隐私保护"].map((cert) => (
              <span key={cert}>
                <BadgeCheck size={16} aria-hidden="true" />
                {cert}
              </span>
            ))}
          </div>
        </div>
        <div className="infra-map" aria-label="Dragon Cloud 全球节点概览">
          {["北京", "上海", "深圳", "新加坡", "法兰克福", "硅谷"].map((city, index) => (
            <span key={city} className={`node node-${index + 1}`}>
              {city}
            </span>
          ))}
          <div className="map-core">
            <Flame size={24} aria-hidden="true" />
            Dragon Fabric
          </div>
        </div>
      </section>

      <section className="section resources-section" id="resources">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Resources</p>
            <h2>动态、文档与实践指南</h2>
          </div>
          <a className="text-link" href="#resources">
            进入资源中心
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="resource-grid">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <article className="resource-card" key={resource.title}>
                <Icon size={24} aria-hidden="true" />
                <span>{resource.meta}</span>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section partner-section" id="合作伙伴">
        <div className="section-heading">
          <p className="eyebrow">Partner Network</p>
          <h2>与生态伙伴共同服务企业云转型</h2>
          <p>Dragon Cloud 面向渠道、技术和服务伙伴开放产品能力、联合方案和交付认证。</p>
        </div>
        <div className="partner-grid">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <article className="partner-card" key={partner.title}>
                <Icon size={25} aria-hidden="true" />
                <h3>{partner.title}</h3>
                <p>{partner.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">Start Building</p>
          <h2>让 Dragon Cloud 专家为你的业务设计上云路径</h2>
        </div>
        <div className="cta-actions">
          <a className="primary-cta" href="#trials">
            免费试用
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="secondary-cta dark" href="#resources">
            联系架构师
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <DragonLogo />
        <div className="footer-columns">
          <div>
            <h3>产品</h3>
            <a href="#产品">云服务器</a>
            <a href="#产品">对象存储</a>
            <a href="#产品">云数据库</a>
          </div>
          <div>
            <h3>解决方案</h3>
            <a href="#解决方案">AI 智算</a>
            <a href="#解决方案">智能制造</a>
            <a href="#解决方案">游戏出海</a>
          </div>
          <div>
            <h3>支持</h3>
            <a href="#resources">文档中心</a>
            <a href="#resources">迁移指南</a>
            <a href="#resources">服务公告</a>
          </div>
          <div>
            <h3>信任</h3>
            <a href="#resources">安全合规</a>
            <a href="#resources">服务等级</a>
            <a href="#resources">合作伙伴</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
