"use client";

import { useState, useEffect } from "react";
import { Resource } from "@/types";

const STORAGE_KEY = "resources";

function getStoredResources(): Resource[] {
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

export function useResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = getStoredResources();
    setResources(stored);
    setIsLoading(false);
  }, []);

  const saveResources = (newResources: Resource[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newResources));
    setResources(newResources);
  };

  const addResource = (resource: Omit<Resource, "id">) => {
    const newResource: Resource = {
      ...resource,
      id: Date.now().toString(),
    };
    const newResources = [...resources, newResource];
    saveResources(newResources);
  };

  const updateResource = (id: string, updates: Partial<Resource>) => {
    const newResources = resources.map((r) =>
      r.id === id ? { ...r, ...updates } : r
    );
    saveResources(newResources);
  };

  const deleteResource = (id: string) => {
    const newResources = resources.filter((r) => r.id !== id);
    saveResources(newResources);
  };

  const getResource = (id: string): Resource | undefined => {
    return resources.find((r) => r.id === id);
  };

  return {
    resources,
    isLoading,
    addResource,
    updateResource,
    deleteResource,
    getResource,
  };
}
