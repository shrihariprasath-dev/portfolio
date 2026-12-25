// Areas of expertise shown in the hero. `part` is the chip on the board that the
// view moves to, and `demo` is the matching tab in the lab section. EV design has
// its own section instead. Order set by the site owner: EPS and AUTOSAR,
// SDV, EV design, then power systems.
export const STOPS = [
  { part: "U6", label: "EPS on AUTOSAR", text: "My current work: automotive ECU software for an EPS product on Classic AUTOSAR.", demo: "#lab-autosar" },
  { part: "U3", label: "Electric steering", text: "My core expertise: Column Drive, Belt Drive and Steer-by-Wire.", demo: "#lab-steering" },
  { part: "U7", label: "Secure Boot", text: "Secure Boot and Secure Application features to ISO/SAE 21434.", demo: "#lab-boot" },
  { part: "U10", label: "Vehicle networks", text: "CAN, CAN FD and FlexRay, analysed with CANoe, CANalyzer and CANape.", demo: "#lab-can" },
  { part: "U2", label: "EPS platform", text: "Platform software components for Electric Power Steering, released through CI/CD.", demo: "#lab-pipeline" },
  { part: "U5", label: "SDV", text: "Software-defined vehicle systems, within my work in Korea.", demo: "#lab-sdv" },
  { part: "E1", label: "EV design", text: "My own interest, pursued through a postgraduate course at CART, IIT Delhi.", demo: "#ev", action: "Explore the car" },
  { part: "U1", label: "Power systems", text: "Hybrid solar and grid systems, on-grid and off-grid, and industrial power systems.", demo: "#lab-power" },
];
