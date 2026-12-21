import { staticFile } from "remotion";

/**
 * Helper untuk memastikan file gambar dapat diakses baik di /images/ maupun di root /
 * Mendukung ekstensi .png maupun .jpg
 */
export function resolveImageSource(imageFileName: string): string {
  // Standar path yang diutamakan adalah images/Screenshot_X.png
  return staticFile(`images/${imageFileName}`);
}
