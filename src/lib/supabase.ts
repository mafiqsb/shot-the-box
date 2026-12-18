import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false },
});

export type Album = {
  id: string;
  names: string;
  slug: string;
  descriptions: string | null;
  cover_image: string | null;
  images: string[];
  location: string | null;
  category: string;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type Video = {
  id: string;
  title: string;
  slug: string;
  descriptions: string | null;
  video_url: string;
  thumbnail_url: string | null;
  location: string | null;
  duration: string | null;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  category: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Inquiry = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  wedding_date: string | null;
  location: string | null;
  service: string | null;
  message: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

// Albums
export async function getAlbums(): Promise<Album[]> {
  const { data, error } = await supabase
    .from("stb_albums")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getFeaturedAlbums(): Promise<Album[]> {
  const { data, error } = await supabase
    .from("stb_albums")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(3);
  if (error) throw error;
  return data || [];
}

export async function getAlbumBySlug(slug: string): Promise<Album | null> {
  const { data, error } = await supabase
    .from("stb_albums")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();
  if (error) return null;
  return data;
}

// Videos
export async function getVideos(): Promise<Video[]> {
  const { data, error } = await supabase
    .from("stb_videos")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getFeaturedVideos(): Promise<Video[]> {
  const { data, error } = await supabase
    .from("stb_videos")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(3);
  if (error) throw error;
  return data || [];
}

// Posts
export async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("stb_posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { data, error } = await supabase
    .from("stb_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();
  if (error) return null;
  return data;
}

// Inquiries
export async function createInquiry(inquiry: {
  name: string;
  phone?: string;
  email?: string;
  wedding_date?: string;
  location?: string;
  service?: string;
  message?: string;
}): Promise<void> {
  const { error } = await supabase.from("stb_inquiries").insert(inquiry);
  if (error) throw error;
}
