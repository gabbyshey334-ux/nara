/**
 * Product photos the user uploads. The backend keeps the original file untouched
 * (POST /assets?kind=product_image) and serves it back from /assets/{id}/download.
 */
import { API_URL, MOCK_MODE, apiFetch, mockDelay } from "./client";

export type ProductPhoto = { id: string; url: string; name: string };

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PHOTO_MAX_BYTES = 8 * 1024 * 1024;

type ApiAsset = { id: string; kind: string; original_filename: string; deleted_at: string | null };

const toPhoto = (a: ApiAsset): ProductPhoto => ({ id: a.id, url: `${API_URL}/assets/${a.id}/download`, name: a.original_filename });

/** Photos uploaded before, newest first. */
export async function listProductPhotos(): Promise<ProductPhoto[]> {
  if (MOCK_MODE) {
    await mockDelay(300);
    return []; // preview mode keeps nothing between visits
  }
  const { assets } = await apiFetch<{ assets: ApiAsset[] }>("/assets?kind=product_image");
  return assets.filter((a) => !a.deleted_at).map(toPhoto);
}

export async function uploadProductPhoto(file: File): Promise<ProductPhoto> {
  if (MOCK_MODE) {
    await mockDelay(700);
    return { id: crypto.randomUUID(), url: URL.createObjectURL(file), name: file.name };
  }
  const form = new FormData();
  form.append("image", file);
  const { asset } = await apiFetch<{ asset: ApiAsset }>("/assets?kind=product_image", { method: "POST", body: form });
  return toPhoto(asset);
}
