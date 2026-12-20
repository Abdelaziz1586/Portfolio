/* ==========================================================================
   Portfolio Content Data — Abdelaziz Mohamed
   Preserves all real personal info, setups, projects, skills, and reviews.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  SITE: {
    name: "Abdelaziz Mohamed",
    role: "Backend Developer",
    email: "work@abdelazizmohamed.me",
    github: "https://github.com/Abdelaziz1586",
    navigation: [
      { label: "Setups", href: "#server-setups" },
      { label: "Discord", href: "#discord-setups" },
      { label: "Work", href: "#work" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "About", href: "#about" },
      { label: "Stack", href: "#stack" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    stats: [
      { value: "12+", label: "Featured projects across backend, games, and automation" },
      { value: "Java", label: "Primary runtime for reliable production systems" },
      { value: "24/7", label: "Mindset for resilient server communities" },
    ],
    metrics: [
      { value: "Meraki", label: "Studio experience" },
      { value: "Minecraft", label: "Server infrastructure" },
      { value: "APIs", label: "Backend platforms" },
      { value: "JDA", label: "Discord automation" },
    ],
    terminalLines: [
      "$ boot portfolio-core",
      "profile: backend developer",
      "focus: performance, reliability, clean APIs",
      "systems: minecraft infra, pterodactyl, discord",
      "status: ready for the next build",
    ],
  },

  PROJECT_FILTERS: ["All", "Java", "Minecraft", "Backend", "AI", "Discord", "Security"],

  SERVER_SETUPS: [
    {
      title: "Sakura Modern | Practice Setup",
      category: "Custom Practice Server",
      description:
        "A premium, fully custom practice setup built for competitive Minecraft communities. Sakura Modern pairs a bespoke Practice plugin with load-aware arena scaling, automatically provisioning new arenas as player demand rises so server owners can keep matches flowing without manual intervention.",
      highlights: [
        "Custom Practice plugin tailored around queues, parties, kits, and ranked play",
        "Automatic arena scaling that creates fresh arenas when server load increases",
        "Polished hub flow with NPC selectors, clean menus, scoreboards, and party tools",
        "Built as a launch-ready setup for studios that want a premium practice experience",
      ],
      stats: [
        { value: "Custom", label: "Practice plugin" },
        { value: "Auto", label: "Arena scaling" },
        { value: "Ranked", label: "Queue support" },
      ],
      chapters: [
        {
          step: "01",
          kicker: "Hub Architecture",
          title: "Launch-ready lobby & instant mode routing.",
          body: "Polished hub flow with NPC selectors, clean menus, and zero-friction entry so players jump straight from join to active matches.",
          imageIndex: 0,
          secondaryIndex: 1,
          badge: "Hub & NPCs",
        },
        {
          step: "02",
          kicker: "Elastic Infrastructure",
          title: "Load-aware automatic arena scaling.",
          body: "Pairs a bespoke Practice plugin with dynamic arena provisioning—spinning up fresh arenas automatically as concurrent player demand rises.",
          imageIndex: 2,
          secondaryIndex: 4,
          badge: "Auto-Scaling Queues",
        },
        {
          step: "03",
          kicker: "Competitive Core",
          title: "Ranked queues, custom kits, and precision rules.",
          body: "Engineered for competitive Minecraft communities with responsive kit selection, Elo-ready ranked queues, and crisp player feedback.",
          imageIndex: 4,
          secondaryIndex: 2,
          badge: "Kits & Ranked",
        },
        {
          step: "04",
          kicker: "Social Flows",
          title: "Complete party lifecycle & ownership tools.",
          body: "Seamless party creation, member rosters, moderation kicks, and instant ownership transfer—built as a turnkey setup for serious studios.",
          imageIndex: 3,
          secondaryIndex: 5,
          badge: "Party Systems",
        },
      ],
      images: [
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-hub-overview.png",
          alt: "Sakura Modern practice hub with NPC mode selectors",
          caption: "Practice hub overview",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-practice-npcs.png",
          alt: "Sakura Modern lobby with NPC selectors for practice modes",
          caption: "Mode selector lobby",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-ranked-queue.png",
          alt: "Sakura Modern ranked queue menu",
          caption: "Ranked queue menu",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-party-creation.png",
          alt: "Sakura Modern party creation interface",
          caption: "Party creation flow",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-kit-selection.png",
          alt: "Sakura Modern kit selection menu",
          caption: "Kit selection",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-party-members.png",
          alt: "Sakura Modern party members management menu",
          caption: "Party management",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-party-kick.png",
          alt: "Sakura Modern party kick management menu",
          caption: "Party controls",
        },
        {
          src: "assets/minecraft-server-setups/sakura-modern/sakura-modern-party-transfer.png",
          alt: "Sakura Modern party ownership transfer menu",
          caption: "Ownership transfer",
        },
      ],
    },
  ],

  DISCORD_SETUPS: [
    {
      name: "Arioxa Cloud",
      subtitle: "Virtual Power, Real Performance",
      publicDescription: "Virtual Power, Real Performance",
      contribution:
        "Bot-assisted community operations for a cloud-hosting focused Discord, helping the server feel more structured and responsive for members.",
      invite: "https://discord.gg/SQvjvHsxr",
      logo: "assets/discord-setups/arioxa-cloud/logo.png",
      members: 43,
      online: 11,
      tags: ["Cloud", "Community", "Automation"],
    },
    {
      name: "Blazit | Network",
      subtitle: "Minecraft network community",
      publicDescription: "Minecraft Server For Premium And Cracked Users IP : blazit.mine.bz",
      contribution:
        "Bot support for a Minecraft network community, helping connect server activity, member flow, and Discord-side operations.",
      invite: "https://discord.gg/FWh2YaZD",
      logo: "assets/discord-setups/blazit-network/logo.png",
      members: 31,
      online: 6,
      tags: ["Minecraft", "Network", "Bots"],
    },
    {
      name: "Meraki Studios: Community Edition",
      subtitle: "Studio community hub",
      publicDescription: "The Official Organization where a bunch of Nerds create limitless projects.",
      contribution:
        "Bot systems and community automation for a studio-oriented Discord where projects, announcements, and member interaction need to stay clear.",
      invite: "https://discord.gg/2jjDMJvcp",
      logo: "assets/discord-setups/meraki-studios-community-edition/logo.png",
      members: 41,
      online: 17,
      tags: ["Studio", "Community", "Projects"],
    },
    {
      name: "Falcon Community",
      subtitle: "FalconMC community server",
      publicDescription: "Official Server for Falcon Community (FalconMC)",
      contribution:
        "Discord bot support for a Minecraft community with game-facing workflows, community signals, and member engagement utilities.",
      invite: "https://discord.gg/suBfjAeD",
      logo: "assets/discord-setups/falcon-community/logo.png",
      members: 57,
      online: 10,
      tags: ["Minecraft", "PVP", "Community"],
    },
  ],

  PROJECTS: [
    {
      title: "Vyn Programming Language",
      category: "Language",
      tags: ["Java", "Compiler", "Scripting"],
      description:
        "A modern, statement-driven scripting language built on Java with a Blueprint system, native concurrency, and expressive syntax.",
      features: [
        "Native concurrency with split blocks",
        "Object-oriented system using Blueprints",
        "Built-in HTTP fetch and JSON support",
      ],
      link: "https://github.com/Abdelaziz1586/Vyn",
      linkLabel: "View on GitHub",
      visual: {
        kind: "brand-code",
        image: "assets/projects/vyn-logo.png",
        imageAlt: "Vyn Programming Language logo",
        caption: "Abdelaziz1586/Vyn · service.vyn",
        filename: "service.vyn",
        pills: ["Blueprints OOP", "split Concurrency", "Native fetch"],
        code: [
          "blueprint Service do",
          "  make name",
          "  make status",
          "  build takes name do",
          '    make me.name name',
          '    make me.status "IDLE"',
          "  end",
          "  task start do",
          '    make me.status "RUNNING"',
          '    say me.name + " is " + me.status',
          "  end",
          "end",
        ].join("\n"),
      },
    },
    {
      title: "DHelper",
      category: "Backend",
      tags: ["Java", "Persistence", "ORM"],
      description:
        "A Java persistence helper that removes repetitive data access work and lets teams switch storage backends without rewriting CRUD logic.",
      features: [
        "Unified async CRUD API via DataHandler",
        "Supports SQL, MongoDB, and file-based storage",
        "Annotation-driven mapping with built-in caching",
      ],
      link: "https://github.com/Abdelaziz1586/DHelper",
      linkLabel: "View on GitHub",
      visual: {
        kind: "code",
        caption: "Abdelaziz1586/DHelper · User.java",
        filename: "User.java",
        pills: ["SQLite / MySQL / Postgres", "MongoDB", "JSON / YAML / TOML"],
        code: [
          '@Entity("users")',
          "public class User {",
          "  @Id private UUID id;",
          '  @Column("username") private String name;',
          "  @Column private int level;",
          "}",
          "",
          "DataHandler<User, UUID> handler =",
          "    DHelper.createHandler(User.class, config);",
          "handler.save(user).join();",
        ].join("\n"),
      },
    },
    {
      title: "MSHJava Hibernation System",
      category: "Infrastructure",
      tags: ["Java", "Pterodactyl", "Minecraft"],
      description:
        "A Pterodactyl system built in Java to dramatically lower CPU and RAM usage for Minecraft: Java Edition servers through hibernation.",
      features: [
        "Reduces idle server costs to near-zero",
        "Seamless Pterodactyl egg integration",
        "High-performance, low-overhead design",
      ],
      link: "https://www.sourcexchange.net/products/minecraft-java-hibernation-system",
      linkLabel: "View on SourceXchange",
      visual: {
        kind: "architecture",
        caption: "Pterodactyl Egg · Java Edition Lifecycle",
        eyebrow: "Resource Hibernation Engine",
        headline: "Near-zero idle footprint. Instant player wake.",
        metrics: [
          { value: "0%", label: "Idle CPU draw" },
          { value: "Java", label: "Edition runtime" },
          { value: "Auto", label: "Join wake trigger" },
        ],
        steps: [
          { label: "01", title: "Empty Server", detail: "Detects 0 online players" },
          { label: "02", title: "Hibernate", detail: "Suspends JVM & frees RAM" },
          { label: "03", title: "Player Ping", detail: "Intercepts handshake & wakes" },
        ],
      },
    },
    {
      title: "MSHBedrock Hibernation System",
      category: "Infrastructure",
      tags: ["Java", "Pterodactyl", "Minecraft"],
      description:
        "A Pterodactyl system for Minecraft: Bedrock Edition servers that brings the same resource-saving hibernation flow to Bedrock communities.",
      features: [
        "Resource saving for the Bedrock ecosystem",
        "Easy setup with a custom Pterodactyl egg",
        "Maintains server state during hibernation",
      ],
      link: "https://www.sourcexchange.net/products/minecraft-bedrock-hibernation-system",
      linkLabel: "View on SourceXchange",
      visual: {
        kind: "architecture",
        caption: "Pterodactyl Egg · Bedrock Edition Lifecycle",
        eyebrow: "Bedrock Hibernation Engine",
        headline: "Dedicated Bedrock resource conservation.",
        metrics: [
          { value: "UDP", label: "RakNet listener" },
          { value: "Bedrock", label: "Cross-platform" },
          { value: "State", label: "Safely persisted" },
        ],
        steps: [
          { label: "01", title: "Idle Watch", detail: "Monitors Bedrock player count" },
          { label: "02", title: "State Flush", detail: "Saves world & enters sleep" },
          { label: "03", title: "Auto Resume", detail: "Boots live on first connect" },
        ],
      },
    },
    {
      title: "Minecraft Gemini AI Agent",
      category: "AI",
      tags: ["Java", "AI", "Minecraft"],
      description:
        "A wrapper agent using Google's Gemini AI to enable automated building and AI-driven tasks inside Minecraft.",
      features: [
        "Gemini AI integration for logic and planning",
        "Automated in-game construction",
        "Java-based architecture",
      ],
      link: "https://github.com/Abdelaziz1586/AIAgent",
      linkLabel: "View on GitHub",
      visual: {
        kind: "code",
        caption: "Abdelaziz1586/AIAgent · GeminiHandler.java",
        filename: "GeminiHandler.java",
        pills: ["Google GenAI SDK", "Structured JSON Schema", "Bukkit World Builder"],
        code: [
          "public static void initialize(final String apiKey) {",
          "  client = new Client.Builder()",
          "      .apiKey(apiKey).build();",
          "",
          "  config = GenerateContentConfig.builder()",
          "      .systemInstruction(Content.fromParts(",
          "          Part.fromText(loadSystemPrompt())))",
          "      .responseSchema(buildSchema())",
          '      .responseMimeType("application/json")',
          "      .build();",
          "}",
        ].join("\n"),
      },
    },
    {
      title: "Guilds Plugin",
      category: "Community",
      tags: ["BungeeCord", "Java", "Minecraft"],
      description:
        "A scalable BungeeCord guilds plugin with deep customization for server owners building stronger player communities.",
      features: [
        "Customizable guild systems",
        "Built-in invitation and tag flows",
        "Optimized for BungeeCord networks",
      ],
      link: "https://github.com/Abdelaziz1586/Guilds",
      linkLabel: "View on GitHub",
      visual: {
        kind: "code",
        caption: "Abdelaziz1586/Guilds · Guild.java",
        filename: "Guild.java",
        pills: ["BungeeCord Proxy", "Protocolize Menus", "Ranks & Permissions"],
        code: [
          "public final class Guild {",
          "  private UUID owner;",
          "  private String name;",
          "  private final Ranks ranks;",
          "  private final long createdAt;",
          "  private final GuildTag guildTag;",
          "  private final GuildMutes guildMutes;",
          "  private final Set<GuildPlayer> onlineMembers;",
          "}",
        ].join("\n"),
      },
    },
    {
      title: "PebbleAntiVPN Rework",
      category: "Security",
      tags: ["Spigot", "Security", "Java"],
      description:
        "A robust anti-VPN plugin for Minecraft servers that detects and blocks VPNs, proxies, and TOR-based connections.",
      features: [
        "Intelligent detection heuristics",
        "Configurable rules for different server needs",
        "Lightweight, performance-focused design",
      ],
      link: "https://www.spigotmc.org/resources/pebbleanti-vpn-high-quality-free-anti-vpn.92711/",
      linkLabel: "View on SpigotMC",
      visual: {
        kind: "architecture",
        caption: "SpigotMC Resource · Connection Shield",
        eyebrow: "Network Edge Protection",
        headline: "Blocks VPNs, proxies, and TOR before join.",
        metrics: [
          { value: "Async", label: "Zero tick lag" },
          { value: "3-Layer", label: "VPN / Proxy / TOR" },
          { value: "Rules", label: "Custom policies" },
        ],
        steps: [
          { label: "01", title: "Pre-Login", detail: "Inspects incoming client IP" },
          { label: "02", title: "Heuristics", detail: "Scores ASN, proxy & TOR lists" },
          { label: "03", title: "Enforce", detail: "Blocks or alerts staff live" },
        ],
      },
    },
    {
      title: "WorldChatter",
      category: "Communication",
      tags: ["Minecraft", "API", "Spigot"],
      description:
        "A feature-rich chat plugin for SpigotMC that gives server teams precise control over player communication and formatting.",
      features: [
        "Extensive formatting and channel options",
        "Developer API for integration",
        "Built for larger server communities",
      ],
      link: "https://github.com/OmarOmar93/WorldChatter",
      linkLabel: "View on GitHub",
      visual: {
        kind: "banner",
        image: "assets/projects/worldchatter-banner.png",
        imageAlt: "WorldChatter plugin banner",
        caption: "OmarOmar93/WorldChatter · Banner & Moderation",
        pills: ["Anti-Swear", "Anti-Repeat", "Anti-ADs", "Bungee & Velocity"],
      },
    },
    {
      title: "LiarsTable",
      category: "Game Dev",
      tags: ["Minecraft", "GameDev", "Java"],
      description:
        "A custom multiplayer card game implemented inside Minecraft, showcasing creative gameplay systems and interaction design.",
      features: [
        "Custom game logic and UI",
        "Multiplayer-ready architecture",
        "Interactive and polished gameplay",
      ],
      link: "https://youtu.be/lQrCyVOHZhk?si=x5_hd8ZbsGvjCO8b",
      linkLabel: "Watch demo",
      visual: {
        kind: "media",
        image: "assets/projects/liarstable-demo.jpg",
        imageAlt: "LiarsTable Minecraft multiplayer card game demo preview",
        caption: "YouTube Showcase · Multiplayer Card Game",
        badge: "Video Demo",
      },
    },
    {
      title: "Nitro-ify Bot",
      category: "Automation",
      tags: ["Java", "JDA", "Discord"],
      description:
        "A Discord bot built with JDA to manage Nitro-related services, perks, and community automation reliably.",
      features: [
        "Automated role and perk management",
        "Secure command interface",
        "Built on the Java Discord API",
      ],
      link: "https://www.youtube.com/watch?v=JL9WowuYoYw",
      linkLabel: "Watch demo",
      visual: {
        kind: "media",
        image: "assets/projects/nitroify-demo.jpg",
        imageAlt: "Nitro-ify Discord bot video demo thumbnail",
        caption: "YouTube Showcase · Java Discord API Bot",
        badge: "Video Demo",
      },
    },
    {
      title: "Enhanced PvP",
      category: "Game Systems",
      tags: ["Java", "Minecraft", "Discord"],
      description:
        "A comprehensive PvP plugin with missions, quests, cosmetic trails, and Discord integration to deepen player engagement.",
      features: [
        "Quest and mission system for retention",
        "Discord linkage for stats and notifications",
        "Cosmetic trails and rewards",
      ],
      link: "https://github.com/Abdelaziz1586/StrongMCPvP",
      linkLabel: "View on GitHub",
      visual: {
        kind: "code",
        caption: "Abdelaziz1586/StrongMCPvP · PvP.java",
        filename: "PvP.java",
        pills: ["Quests & Streaks", "Particle Trails", "MySQL + Discord Sync"],
        code: [
          "public final class PvP extends JavaPlugin {",
          "  @Override",
          "  public void onEnable() {",
          '    getLogger().info("Loading PvP v1.0...");',
          "    new DataHandler(this);",
          "    // Kits, Quests, Leaderboards & DiscordHandler",
          '    getLogger().info("Loaded PvP v1.0!");',
          "  }",
          "}",
        ].join("\n"),
      },
    },
    {
      title: "PebbleAPI",
      category: "Backend",
      tags: ["API", "Backend", "Java"],
      description:
        "A custom API that serves as the backbone for Meraki Studios services with a focus on availability and low latency.",
      features: [
        "RESTful architecture for easy consumption",
        "Built for high-throughput scenarios",
        "Powers public-facing services",
      ],
      link: "https://pav.merakistudios.dev",
      linkLabel: "View live",
      visual: {
        kind: "architecture",
        caption: "pav.merakistudios.dev · Production REST Backbone",
        eyebrow: "Meraki Studios Service Core",
        headline: "High-throughput REST backbone for public services.",
        metrics: [
          { value: "REST", label: "Clean JSON contract" },
          { value: "Low ms", label: "Latency target" },
          { value: "Live", label: "Public production" },
        ],
        steps: [
          { label: "GET", title: "Edge Request", detail: "pav.merakistudios.dev" },
          { label: "API", title: "Java Core", detail: "Validates & resolves fast" },
          { label: "200", title: "JSON Payload", detail: "Consistent client contract" },
        ],
      },
    },
  ],

  TICKER_ITEMS: [
    "Java",
    "Minecraft Plugins",
    "Practice Setups",
    "Auto-Scaling Arenas",
    "Backend Systems",
    "Discord Bots",
    "Pterodactyl Eggs",
    "API Development",
    "Performance Optimization",
    "Spigot",
    "BungeeCord",
    "System Architecture",
    "REST APIs",
    "Game Dev",
  ],

  CAPABILITIES: [
    {
      title: "Backend Architecture",
      description:
        "Designing APIs, service boundaries, storage layers, and operational flows that remain understandable as traffic grows.",
      points: ["RESTful systems", "Persistence design", "Clean service contracts"],
    },
    {
      title: "Minecraft Infrastructure",
      description:
        "Building plugins, Pterodactyl integrations, hibernation systems, and performance-focused tooling for active communities.",
      points: ["Spigot and BungeeCord", "Server cost reduction", "Gameplay systems"],
    },
    {
      title: "Automation and Integrations",
      description:
        "Connecting community platforms, Discord bots, AI agents, and developer APIs so teams can operate faster with less manual work.",
      points: ["JDA bots", "Gemini agents", "Workflow automation"],
    },
  ],

  EXPERIENCE: [
    {
      title: "Start with the bottleneck",
      description:
        "Identify the performance, workflow, or maintainability issue that matters most before adding complexity.",
    },
    {
      title: "Shape the system",
      description:
        "Define the data flow, integration points, and operational boundaries so the build has a clear backbone.",
    },
    {
      title: "Build for operators",
      description:
        "Ship tools that are easy to configure, monitor, debug, and extend after the first release.",
    },
    {
      title: "Tune what matters",
      description:
        "Measure resource usage, latency, and developer friction, then simplify until the system feels dependable.",
    },
  ],

  SKILL_GROUPS: [
    {
      title: "Languages",
      skills: ["Java", "Scripting", "SQL", "JSON"],
    },
    {
      title: "Backend",
      skills: ["REST APIs", "Persistence", "Caching", "Architecture"],
    },
    {
      title: "Minecraft",
      skills: ["Spigot", "BungeeCord", "Pterodactyl", "Game Systems"],
    },
    {
      title: "Integrations",
      skills: ["JDA", "Discord Bots", "Gemini AI", "Git"],
    },
  ],

  TESTIMONIALS: [
    {
      name: "Spark Customer",
      role: "Server Owner",
      company: "Unknown",
      quote:
        "The process was effective, quick and straightforward, they got to work as soon as I commissioned the piece and got it done quickly!!",
      rating: 5,
      avatar:
        "https://images-ext-1.discordapp.net/external/gUNqCfvJfC-LYxBOTtF1vwMjZQVLXwEayqBznuwZZtU/https/cdn.discordapp.com/avatars/1036670560106725506/e858a6aac6cbaf5e33529575345a18ba.webp?format=webp",
    },
    {
      name: "Daycarrot",
      role: "Server Owner",
      company: "Funblock SMP",
      quote: "+rep",
      rating: 5,
      avatar:
        "https://cdn.discordapp.com/avatars/284311631364751360/af0bddf404efe5fc10cd0d3664e1c411.webp?size=80",
    },
    {
      name: "SirMak",
      role: "Server Owner",
      company: "Spark's Customer",
      rating: 5,
      quote:
        "CZY BINKIE was great to work with. Created exactly what I needed in a very timely manner. Great work",
      avatar:
        "https://cdn.discordapp.com/avatars/220914778359595010/ba0467025fcf473d0801ce7bf25b1709.webp?size=80",
    },
    {
      name: "Mike Olyerhoek",
      role: "Founder",
      company: "FreezeHost",
      quote:
        "Works perfectly! I can host 2000 servers on a single node thanks to MSH. Msh basically just turns off the server when no one is online, then turns back on when someone joins, its PERFECT!",
      rating: 5,
      avatar:
        "https://cdn.discordapp.com/avatars/728156032022347826/a4172fc214eea1379c209a659be3d775.webp?size=80",
    },
  ],
};
