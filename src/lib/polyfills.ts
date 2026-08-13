// Polyfill untuk CanvasRenderingContext2D.getImageData agar aman dari nilai NaN
// yang bisa terjadi pada WebGL canvas di beberapa browser/device.
if (typeof window !== 'undefined' && typeof CanvasRenderingContext2D !== 'undefined') {
  if (!(CanvasRenderingContext2D.prototype as { _isPatchedForAscii?: boolean })._isPatchedForAscii) {
    const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    CanvasRenderingContext2D.prototype.getImageData = function(sx: number, sy: number, sw: number, sh: number, ...args: any[]) {
      // Pastikan semua parameter diconvert ke integer (long) dan tangani NaN
      const safeSx = Math.floor(Number(sx) || 0);
      const safeSy = Math.floor(Number(sy) || 0);
      const safeSw = Math.max(1, Math.floor(Number(sw) || 1));
      const safeSh = Math.max(1, Math.floor(Number(sh) || 1));
      return originalGetImageData.call(this, safeSx, safeSy, safeSw, safeSh, ...args);
    };
    (CanvasRenderingContext2D.prototype as { _isPatchedForAscii?: boolean })._isPatchedForAscii = true;
  }
}
