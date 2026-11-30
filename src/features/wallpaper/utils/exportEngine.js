import { toPng } from 'html-to-image';

/**
 * Generates today's date formatted as YYYYMMDD
 */
export const getFormattedDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
};

/**
 * Captures the target DOM element as a high-resolution PNG and triggers browser download
 * @param {HTMLElement} element - The target DOM element to capture
 * @param {number} width - Output image width in pixels
 * @param {number} height - Output image height in pixels
 * @param {string} prefix - Custom prefix for filename (default: 'wallpaper-schedule')
 */
export const downloadWallpaperAsPng = async (
  element,
  width,
  height,
  prefix = 'wallpaper-schedule'
) => {
  if (!element) {
    throw new Error('Export element not found');
  }

  // Small delay to ensure CSS styles & webfonts are settled
  await new Promise((resolve) => setTimeout(resolve, 150));

  try {
    const dataUrl = await toPng(element, {
      quality: 1,
      pixelRatio: 1,
      width,
      height,
      style: {
        transform: 'none',
        transformOrigin: 'top left',
      },
      cacheBust: true,
    });

    const dateStr = getFormattedDate();
    const filename = `${prefix}-${dateStr}.png`;

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return filename;
  } catch (error) {
    console.error('Failed to export wallpaper image:', error);
    throw error;
  }
};
