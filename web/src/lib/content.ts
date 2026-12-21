import type { RecordModel } from 'pocketbase';
import { pocketbaseClient } from '@/lib/pocketbase-client';
export interface Category extends RecordModel { name: string }
export interface Product extends RecordModel { name: string; slug: string; description: string; category: string; image_url: string; photos: string[]; illustrative: boolean; featured: boolean; expand?: { category?: Category } }
export interface GalleryImage extends RecordModel { title: string; category: string; image_url: string; photo: string; illustrative: boolean; expand?: { category?: Category } }
export interface Testimonial extends RecordModel { quote: string }
export function imageUrl(record: Product | GalleryImage) {
 const file = 'photos' in record ? record.photos?.[0] : record.photo;
 return file ? pocketbaseClient.files.getURL(record, file) : record.image_url;
}
export function productImages(record: Product) {
 const files = (record.photos || []).map(file => pocketbaseClient.files.getURL(record, file));
 return files.length ? files : record.image_url ? [record.image_url] : [];
}
