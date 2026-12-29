import fs from "node:fs";

/**
 * Reads the running time from an mp4's own header (moov > mvhd) at build time,
 * so nobody has to type durations by hand. Returns whole seconds, or undefined.
 */
export function mp4Seconds(path: string): number | undefined {
  let fd: number | undefined;
  try {
    fd = fs.openSync(path, "r");
    const size = fs.fstatSync(fd).size;
    const head = Buffer.alloc(16);
    const walk = (start: number, end: number, want: string): [number, number] | undefined => {
      let at = start;
      while (at + 8 <= end) {
        fs.readSync(fd!, head, 0, 16, at);
        let len = head.readUInt32BE(0);
        let header = 8;
        if (len === 1) {
          len = Number(head.readBigUInt64BE(8));
          header = 16;
        } else if (len === 0) len = end - at;
        if (len < header) return;
        if (head.toString("latin1", 4, 8) === want) return [at + header, at + len];
        at += len;
      }
    };
    const moov = walk(0, size, "moov");
    const mvhd = moov && walk(moov[0], moov[1], "mvhd");
    if (!mvhd) return;
    const b = Buffer.alloc(32);
    fs.readSync(fd, b, 0, 32, mvhd[0]);
    const v1 = b[0] === 1;
    const scale = b.readUInt32BE(v1 ? 20 : 12);
    const units = v1 ? Number(b.readBigUInt64BE(24)) : b.readUInt32BE(16);
    return scale ? Math.max(1, Math.round(units / scale)) : undefined;
  } catch {
    return;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}
