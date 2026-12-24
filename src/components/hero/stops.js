// Areas of expertise shown in the hero. `part` is the chip on the board that the
// view moves to, and `demo` is the matching tab in the lab section. EV design was
// studied, not practised in industry, so it links to its own section instead.
export const STOPS = [
  { part: "U1", label: "Power electronics", text: "Smart solar UPS, MPPT chargers and online UPS, monitored over IoT.", demo: "#lab-power" },
  { part: "U2", label: "Build automation", text: "EPS platform components, released through an automated CI/CD pipeline.", demo: "#lab-pipeline" },
  { part: "U3", label: "Electric steering", text: "Column Drive, Belt Drive, Dual Pinion and Steer-by-Wire ECUs.", demo: "#lab-steering" },
  { part: "U6", label: "AUTOSAR", text: "BSW, MCAL and complex drivers, with RTE, OS and NVM integration.", demo: "#lab-autosar" },
  { part: "U7", label: "Secure Boot", text: "Secure Boot and Secure Application features to ISO/SAE 21434.", demo: "#lab-boot" },
  { part: "U10", label: "Vehicle networks", text: "CAN, CAN FD and FlexRay, analysed with CANoe, CANalyzer and CANape.", demo: "#lab-can" },
  { part: "U5", label: "SDV", text: "Software-defined vehicle systems, part of my current work in Korea.", demo: "#lab-sdv" },
  { part: "E1", label: "EV design", text: "Batteries, motors, inverters and charging, from my PG Diploma at IIT Delhi.", demo: "#ev", action: "Explore the car" },
];
