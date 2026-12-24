// Content for the hero circuit board. Every label comes from the CV.
// Board coordinates: x runs left to right, z runs top (negative) to bottom.

// Career chain, oldest to newest. Signals flow along the buses U1 -> U5.
export const CAREER = [
  {
    id: "U1",
    pos: [-2.55, 0.45],
    size: 0.55,
    marking: ["SS SYS", "R&D"],
    label: "2013–2019 · SS SYSTEMS",
    info: {
      title: "Engineer Design → Senior Engineer, Embedded System Design (R&D)",
      org: "SS Systems · Coimbatore",
      period: "Jun 2013 – Mar 2019",
      detail: "Smart solar UPS, MPPT charger and online UPS products; IoT monitoring and control for UPS fleets (MQTT).",
    },
  },
  {
    id: "U2",
    pos: [-1.45, -0.05],
    size: 0.62,
    marking: ["UST", "LEAD"],
    label: "2019–2022 · UST GLOBAL",
    info: {
      title: "Embedded Software Lead",
      org: "UST Global Technologies · Coimbatore",
      period: "Mar 2019 – Jan 2022",
      detail: "EPS platform software components, releases and baselines; automated CI/CD pipeline with Bitbucket and Jenkins.",
    },
  },
  {
    id: "U3",
    pos: [-0.3, 0.45],
    size: 0.72,
    marking: ["ZF TCI", "TECH LEAD"],
    label: "2022–2025 · ZF INDIA",
    info: {
      title: "Technical Specialist → Technical Lead, Automotive Embedded Software",
      org: "ZF Technology Centre India · Hyderabad",
      period: "Jan 2022 – Sep 2025 · Tech Lead from Jan 2024",
      detail: "Integration across 4 EPS ECU platforms incl. Steer-by-Wire: AUTOSAR BSW, RTE/OS/NVM, secure bootloader.",
    },
  },
  {
    id: "U4",
    pos: [0.9, -0.05],
    size: 0.8,
    marking: ["ZF KR", "SW TL"],
    label: "2025–2026 · ZF KOREA",
    info: {
      title: "Software Technical Lead",
      org: "ZF Overseas Inc. · Seoul (onsite)",
      period: "Sep 2025 – Sep 2026",
      detail: "Steering ECU application software on AUTOSAR chassis platforms; technical interface across BSW, safety and cybersecurity teams.",
    },
  },
  {
    id: "U5",
    pos: [2.3, 0.15],
    size: 1.12,
    marking: ["ZF", "SW EXPERT", "2026 →"],
    label: "NOW · SOFTWARE ENGINEER EXPERT",
    main: true,
    info: {
      title: "Software Engineer Expert",
      org: "ZF Overseas Inc. · Seoul (onsite)",
      period: "Oct 2026 – Present",
      detail: "OEM software interface for Asia Pacific: ECU integration, Secure Boot, DV/PV and SOP readiness.",
    },
  },
];

// Skill peripherals wired to the main controller (U5).
export const PERIPHERALS = [
  {
    id: "U6",
    pos: [-0.95, -1.3],
    size: [0.78, 0.5],
    marking: ["AUTOSAR", "CP · AP"],
    label: "BSW · MCAL · RTE",
    info: {
      title: "AUTOSAR & Platform",
      detail: "AUTOSAR Classic and Adaptive, BSW/MCAL, RTE, OS, NVM, SDV middleware.",
    },
  },
  {
    id: "U7",
    pos: [0.25, -1.3],
    size: [0.6, 0.5],
    marking: ["HSM", "SEC BOOT"],
    label: "ISO/SAE 21434",
    info: {
      title: "Security & Boot",
      detail: "Bootloader, Secure Boot, OTA incl. A/B swap, ISO/SAE 21434.",
    },
  },
  {
    id: "U8",
    pos: [1.2, -1.3],
    size: [0.55, 0.42],
    marking: ["FLASH", "OTA A/B"],
    label: "FLASH",
    info: { title: "OTA updates", detail: "Over-the-air software updates with A/B bank swap." },
  },
  {
    id: "U9",
    pos: [2.05, -1.3],
    size: [0.5, 0.4],
    marking: ["EEPROM", "NVM"],
    label: "NVM",
    info: { title: "Non-volatile memory", detail: "AUTOSAR NVM stack configuration and integration." },
  },
  {
    id: "U10",
    pos: [2.0, 1.6],
    size: [0.5, 0.36],
    marking: ["CAN FD", "XCVR"],
    label: null,
    info: { title: "Vehicle networks", detail: "CAN, CAN FD, FlexRay, plus I2C, SPI, UART and MQTT." },
  },
];

export const EDUCATION = [
  {
    id: "E1",
    pos: [-2.7, 1.62],
    marking: ["IIT DELHI", "PGDEV"],
    label: "EV · 2025–26",
    info: { title: "PG Diploma in Electric Vehicles", org: "CART, IIT Delhi", period: "Oct 2025 – Dec 2026" },
  },
  {
    id: "E2",
    pos: [-1.85, 1.62],
    marking: ["ANNA UNIV", "M.S. RES"],
    label: "ICE · 2016–21",
    info: { title: "M.S. by Research, Information & Communication Eng.", org: "Anna University, Chennai", period: "Jan 2016 – Mar 2021" },
  },
  {
    id: "E3",
    pos: [-1.0, 1.62],
    marking: ["KPR IET", "B.E."],
    label: "EECE · 2010–13",
    info: { title: "B.E., Electrical, Electronics & Communications Eng.", org: "KPR Institute of Engineering & Technology", period: "2010 – 2013" },
  },
];

export const AWARDS = [
  { id: "D1", pos: [-0.05, 1.62], label: "ZF STAR ×2", info: { title: "ZF Star Awards", period: "Q3 2023 · Q4 2024" } },
  { id: "D2", pos: [0.5, 1.62], label: "ZF EXCEL ×3", info: { title: "ZF Excellence Awards", period: "Q4 2022 · Q1 2023 · Q3 2024" } },
  { id: "D3", pos: [1.05, 1.62], label: "UST STAR", info: { title: "UST Global Star Award", period: "2021" } },
];

export const MCU_FAMILIES = "RH850 · AURIX TC2xx/TC3xx · STM32 · PIC";
