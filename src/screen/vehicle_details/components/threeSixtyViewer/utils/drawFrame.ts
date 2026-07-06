export const drawFrame = (
  index: number,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  imageArray: HTMLImageElement[]
) => {
  const canvas = canvasRef.current;
  const ctx = canvas?.getContext("2d");
  const img = imageArray[index];
  if (!canvas || !ctx || !img) return;

  const displayWidth = canvas.offsetWidth;
  const displayHeight = canvas.offsetHeight;

  const devicePixelRatio = window.devicePixelRatio || 1;
  canvas.width = displayWidth * devicePixelRatio;
  canvas.height = displayHeight * devicePixelRatio;

  canvas.style.width = `${displayWidth}px`;
  canvas.style.height = `${displayHeight}px`;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(devicePixelRatio, devicePixelRatio);
  ctx.clearRect(0, 0, displayWidth, displayHeight);

  const scale = Math.min(displayWidth / img.width, displayHeight / img.height);
  const x = (displayWidth - img.width * scale) / 2;
  const y = (displayHeight - img.height * scale) / 2;

  ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
};
