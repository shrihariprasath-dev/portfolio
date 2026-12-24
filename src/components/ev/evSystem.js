// A generic, textbook electric vehicle. Nothing here comes from a real design,
// and the confidential diploma project must stay out of it.

export const BLOCKS = {
  grid: { name: "Grid", text: "Supplies the charging station, and can take energy back from a parked car." },
  station: { name: "Charging station", text: "Connects the car to the grid and agrees the charging power with it." },
  obc: { name: "On-board charger", text: "Converts alternating current from the station into direct current for the battery." },
  battery: { name: "Battery pack + BMS", text: "Stores the main energy. The battery management system protects and balances the cells." },
  capacitor: { name: "Power capacitor", text: "Takes in and gives out short bursts of power, which eases the load on the battery." },
  fuelcell: { name: "Fuel cell", text: "Generates electricity from hydrogen, as a second energy source beside the battery." },
  dcdc: { name: "DC-DC converter", text: "Steps the high voltage down to 12 V for the car's electronics." },
  aux: { name: "12 V system", text: "Feeds the control units, lights, steering and brake electronics." },
  inverter: { name: "Inverter", text: "Converts direct current into alternating current and controls the motor's torque." },
  motor: { name: "Motor", text: "Drives the wheels, and works as a generator when the car slows down." },
  vcu: { name: "Vehicle control unit", text: "Coordinates the whole system, from the driver's request to the power flow." },
  monitoring: { name: "AI/ML monitoring", text: "Condition monitoring: listens to noise and vibration to find faults early." },
};

// `flow` lists the links that carry power: 1 along the drawn direction, -1 against it.
export const MODES = [
  {
    id: "drive",
    label: "Driving",
    text: "The battery feeds the inverter, which drives the motor. The capacitor and fuel cell support it.",
    flow: { battery: 1, capacitor: 1, fuelcell: 1, inverter: 1, motor: 1, dcdc: 1, aux: 1 },
  },
  {
    id: "regen",
    label: "Braking",
    text: "The motor becomes a generator, and its energy returns to the battery and the capacitor.",
    flow: { motor: -1, inverter: -1, battery: -1, capacitor: -1, dcdc: 1, aux: 1 },
  },
  {
    id: "charge",
    label: "Charging",
    text: "Energy flows from the grid through the on-board charger into the battery.",
    flow: { station: 1, port: 1, obc: 1, battery: -1, dcdc: 1, aux: 1 },
  },
  {
    id: "v2g",
    label: "Vehicle to grid",
    text: "The parked car returns energy to the grid. V2X communication agrees when and how much.",
    flow: { battery: 1, obc: -1, port: -1, station: -1, dcdc: 1, aux: 1 },
  },
];

// Blocks at work in each mode, besides the control unit, which always is.
export const ACTIVE = {
  drive: ["battery", "capacitor", "fuelcell", "inverter", "motor", "dcdc", "aux", "monitoring"],
  regen: ["battery", "capacitor", "inverter", "motor", "dcdc", "aux", "monitoring"],
  charge: ["grid", "station", "obc", "battery", "dcdc", "aux"],
  v2g: ["grid", "station", "obc", "battery", "dcdc", "aux"],
};

// Two drawings of the same system. blocks: [x, y, width, height].
// Links to the DC bus are drawn towards it for sources and away from it for loads.
export const SIDE_VIEW = {
  viewBox: "0 0 1200 520",
  font: 19,
  body: "M215 446C195 446 188 424 188 384C188 296 200 264 290 252L418 148C454 114 500 96 570 96H760C820 96 862 112 906 146L1012 232C1102 244 1160 264 1172 344C1178 408 1170 446 1145 446Z",
  details: ["M10 508H1190", "M426 246L446 160C470 132 520 120 574 120H756C810 120 848 132 884 160L968 246Z"],
  wheels: [
    { cx: 380, cy: 446, r: 60 },
    { cx: 980, cy: 446, r: 60 },
  ],
  bus: "M500 368H1010",
  busLabel: [1020, 374, "start"],
  v2x: "M590 88C500 10 160 6 84 122",
  v2xLabel: [330, 26, "middle"],
  signals: ["M640 198H672", "M728 226V244H465V290M728 244V390", "M428 212H387V396"],
  links: {
    station: "M80 186V250",
    port: "M136 330C176 330 160 318 214 318",
    obc: "M364 318H374V262H550V368",
    battery: "M610 390V368",
    capacitor: "M820 346V368",
    fuelcell: "M990 346V368",
    inverter: "M505 368V346",
    motor: "M425 346V402",
    dcdc: "M640 368V346",
    aux: "M680 290V264H880V226",
  },
  blocks: {
    grid: [20, 130, 120, 56],
    station: [20, 250, 116, 258],
    obc: [214, 290, 150, 56],
    battery: [500, 390, 400, 52],
    capacitor: [745, 290, 150, 56],
    fuelcell: [925, 290, 130, 56],
    inverter: [395, 290, 140, 56],
    dcdc: [565, 290, 150, 56],
    aux: [820, 170, 114, 56],
    vcu: [672, 170, 118, 56],
    monitoring: [428, 170, 212, 56],
    motor: [334, 400, 92, 92],
  },
  names: { station: ["Charging", "station"], vcu: ["Vehicle", "control unit"], obc: ["On-board", "charger"], dcdc: ["DC-DC", "converter"], capacitor: ["Power", "capacitor"] },
};

export const TOP_VIEW = {
  viewBox: "0 0 400 690",
  font: 15.5,
  body: "M96 16H304C352 16 378 50 378 110V500C378 550 356 566 316 566H84C44 566 22 550 22 500V110C22 50 48 16 96 16Z",
  details: [],
  wheels: [
    { x: 6, y: 96, w: 16, h: 66 },
    { x: 378, y: 96, w: 16, h: 66 },
    { x: 6, y: 440, w: 16, h: 66 },
    { x: 378, y: 440, w: 16, h: 66 },
  ],
  bus: "M200 216V478",
  busLabel: [200, 206, "middle"],
  v2x: "M96 566V622",
  v2xLabel: [84, 600, "end"],
  signals: ["M112 80V128", "M288 80V108H366V315H342", "M44 152H33V494H44"],
  links: {
    station: "M182 646H218",
    port: "M287 622V488",
    obc: "M218 464H200",
    battery: "M200 345V366",
    capacitor: "M218 394H200",
    fuelcell: "M182 232H200",
    inverter: "M200 394H182",
    motor: "M113 418V470",
    dcdc: "M200 232H218",
    aux: "M287 208V176",
  },
  blocks: {
    grid: [44, 622, 138, 48],
    station: [218, 622, 138, 48],
    obc: [218, 440, 138, 48],
    battery: [58, 288, 284, 54],
    capacitor: [218, 370, 138, 48],
    fuelcell: [44, 208, 138, 48],
    inverter: [44, 370, 138, 48],
    dcdc: [218, 208, 138, 48],
    aux: [218, 128, 138, 48],
    vcu: [90, 32, 220, 48],
    monitoring: [44, 128, 138, 48],
    motor: [44, 470, 138, 48],
  },
  names: {},
};
