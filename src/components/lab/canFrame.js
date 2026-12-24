// Classic CAN 2.0A data frame encoder (11-bit identifier).

export const CAN_ID = 0x1a5;
export const BITRATE = 500_000;

const toBits = (value, width) =>
  Array.from({ length: width }, (_, i) => (value >>> (width - 1 - i)) & 1);

// CRC-15-CAN, polynomial 0x4599, calculated over the unstuffed bits from SOF to data.
export function crc15(bits) {
  let crc = 0;
  for (const bit of bits) {
    const msb = (crc >> 14) & 1;
    crc = (crc << 1) & 0x7fff;
    if (bit !== msb) crc ^= 0x4599;
  }
  return crc;
}

// After five equal bits the sender inserts one bit of the opposite level.
export function stuff(cells) {
  const out = [];
  let run = 0;
  let last = null;
  for (const cell of cells) {
    out.push(cell);
    run = cell.bit === last ? run + 1 : 1;
    last = cell.bit;
    if (run === 5) {
      last = 1 - last;
      out.push({ bit: last, field: cell.field, stuffed: true });
      run = 1;
    }
  }
  return out;
}

// Payload: signed steering angle (0.1 deg/bit) then vehicle speed (0.01 km/h/bit), big endian.
export const encodePayload = (angle, speed) => [
  ...toBits(Math.round(angle * 10) & 0xffff, 16),
  ...toBits(Math.round(speed * 100), 16),
];

/**
 * @param payload data bits as sent
 * @param flipped indices of data bits corrupted on the way to the receiver
 */
export function buildFrame(payload, flipped = []) {
  const header = [
    ["SOF", [0]],
    ["ID", toBits(CAN_ID, 11)],
    ["Control", [0, 0, 0, ...toBits(payload.length / 8, 4)]], // RTR, IDE, r0, DLC
  ];
  const headerBits = header.flatMap(([, bits]) => bits);
  const received = payload.map((bit, i) => (flipped.includes(i) ? 1 - bit : bit));

  const sentCrc = crc15([...headerBits, ...payload]);
  const receivedCrc = crc15([...headerBits, ...received]);
  const ok = sentCrc === receivedCrc;

  const stuffedPart = stuff(
    [...header, ["Data", received], ["CRC", toBits(sentCrc, 15)]].flatMap(([field, bits]) =>
      bits.map((bit) => ({ bit, field }))
    )
  );
  // A receiver that sees a CRC mismatch does not acknowledge, and sends an
  // error flag straight after the ACK delimiter.
  const tail = [
    ["ACK", [1, ok ? 0 : 1, 1]], // CRC delimiter, ACK slot, ACK delimiter
    ok ? ["EOF", Array(7).fill(1)] : ["Error", Array(6).fill(0)],
  ].flatMap(([field, bits]) => bits.map((bit) => ({ bit, field })));

  const cells = [...stuffedPart, ...tail];
  return {
    cells,
    ok,
    sentCrc,
    receivedCrc,
    stuffCount: cells.filter((c) => c.stuffed).length,
    durationUs: (cells.length / BITRATE) * 1e6,
  };
}
