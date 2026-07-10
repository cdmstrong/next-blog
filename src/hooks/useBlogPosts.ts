"use client";

import { useState, useEffect } from "react";
import { BlogPost } from "@/types";

const STORAGE_KEY = "blog_posts";

function getStoredPosts(): BlogPost[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

export function useBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = getStoredPosts();
    setPosts(stored);
    setIsLoading(false);
  }, []);

  const savePosts = (newPosts: BlogPost[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
    setPosts(newPosts);
  };

  const addPost = (post: Omit<BlogPost, "slug"> & { slug?: string }) => {
    const newPost: BlogPost = {
      ...post,
      slug: post.slug || post.title.toLowerCase().replace(/\s+/g, "-"),
    };
    const newPosts = [...posts, newPost];
    savePosts(newPosts);
  };

  const updatePost = (slug: string, updates: Partial<BlogPost>) => {
    const newPosts = posts.map((p) =>
      p.slug === slug ? { ...p, ...updates } : p
    );
    savePosts(newPosts);
  };

  const deletePost = (slug: string) => {
    const newPosts = posts.filter((p) => p.slug !== slug);
    savePosts(newPosts);
  };

  const getPost = (slug: string): BlogPost | undefined => {
    return posts.find((p) => p.slug === slug);
  };

  return { posts, isLoading, addPost, updatePost, deletePost, getPost };
}
