import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { api, FileItem, getUserInfo } from "../../services/api";
import { generateClientThumbnail } from "../../utils/clientThumbnail";
import { saveCachedThumbnailBlob } from "../../utils/thumbnailCache";
import {
  invalidateGroupCaches,
  invalidateGroupFilesCache,
} from "../../utils/clientCache";
import { UploadProgressPanel } from "./UploadProgressPanel";

export type UploadItemStage =
  | "queued"
  | "authorizing"
  | "uploading"
  | "completing"
  | "completed"
  | "failed"
  | "cancelled";

export interface UploadItem {
  id: string;
  groupId: string;
  groupName?: string;
  fileName: string;
  fileSize: number;
  stage: UploadItemStage;
  progress: number; // 0..100 actual transferred bytes
  error?: string;
  uploadedFileId?: string;
  createdAt: number;
}

interface StartUploadOptions {
  groupName?: string;
  onSuccess?: (file: FileItem, targetGroupId: string) => void;
}

interface InternalUploadTask {
  file: File;
  groupId: string;
  groupName?: string;
  onSuccess?: (file: FileItem, targetGroupId: string) => void;
  abortController: AbortController;
}

interface UploadContextValue {
  items: UploadItem[];
  panelOpen: boolean;
  startUpload: (
    groupId: string,
    file: File,
    options?: StartUploadOptions
  ) => Promise<{ id: string }>;
  cancelUpload: (id: string) => void;
  cancelAllUploads: () => void;
  retryUpload: (id: string) => void;
  dismissUpload: (id: string) => void;
  dismissAllCompleted: () => void;
  clearFinishedUploads: () => void;
  closePanel: () => void;
  openPanel: () => void;
}

const MAX_CONCURRENT_UPLOADS = 3;

const UploadContext = createContext<UploadContextValue | null>(null);

export function UploadProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [items, setItems] = useState<UploadItem[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);

  const tasksRef = useRef<Map<string, InternalUploadTask>>(new Map());
  const activeCountRef = useRef(0);
  const queueRef = useRef<Array<() => void>>([]);
  const seqRef = useRef(0);

  const updateItem = useCallback((id: string, patch: Partial<UploadItem>) => {
    setItems((prev) => {
      const idx = prev.findIndex((item) => item.id === id);
      if (idx === -1) return prev;
      const current = prev[idx];
      // Skip no-op updates to avoid unnecessary React re-renders
      const changed = Object.entries(patch).some(
        ([k, v]) => current[k as keyof UploadItem] !== v
      );
      if (!changed) return prev;
      const next = prev.slice();
      next[idx] = { ...current, ...patch };
      return next;
    });
  }, []);

  const drainQueue = useCallback(() => {
    while (activeCountRef.current < MAX_CONCURRENT_UPLOADS && queueRef.current.length > 0) {
      const next = queueRef.current.shift();
      next?.();
    }
  }, []);

  const invalidateCachesForCompletedUpload = useCallback(
    (uploadedFile: FileItem | undefined, targetGroupId: string) => {
      const activeUserId = getUserInfo()?.id || getUserInfo()?._id || null;
      if (uploadedFile && activeUserId) {
        queryClient.setQueriesData<any>(
          { queryKey: ["group-files", activeUserId, targetGroupId] },
          (oldData: any) => {
            if (oldData?.pages && Array.isArray(oldData.pages) && oldData.pages.length > 0) {
              const firstPage = oldData.pages[0];
              const existing = firstPage.files || [];
              const uploadedId = uploadedFile.id || uploadedFile._id;
              if (existing.some((f: any) => (f.id || f._id) === uploadedId)) {
                return oldData;
              }
              return {
                ...oldData,
                pages: [
                  {
                    ...firstPage,
                    files: [uploadedFile, ...existing],
                    pagination: {
                      ...firstPage.pagination,
                      total: (firstPage.pagination?.total || existing.length) + 1,
                    },
                  },
                  ...oldData.pages.slice(1),
                ],
              };
            }
            return oldData;
          }
        );
      }

      invalidateGroupFilesCache(queryClient, activeUserId, targetGroupId);
      invalidateGroupCaches(queryClient, activeUserId);
      queryClient.invalidateQueries({ queryKey: ["my-uploads"] });
      queryClient.invalidateQueries({ queryKey: ["all-files"] });
      queryClient.invalidateQueries({ queryKey: ["shared-with-me"] });
    },
    [queryClient]
  );

  const runTask = useCallback(
    (
      id: string,
      groupId: string,
      file: File,
      options: StartUploadOptions | undefined,
      onInitSettled?: { resolve: (val: { id: string }) => void; reject: (err: any) => void }
    ) => {
      const abortController = new AbortController();
      tasksRef.current.set(id, {
        file,
        groupId,
        groupName: options?.groupName,
        onSuccess: options?.onSuccess,
        abortController,
      });

      let initSettled = false;
      const settleInitResolve = () => {
        if (!initSettled) {
          initSettled = true;
          onInitSettled?.resolve({ id });
        }
      };
      const settleInitReject = (err: any) => {
        if (!initSettled) {
          initSettled = true;
          onInitSettled?.reject(err);
        }
      };

      activeCountRef.current += 1;
      updateItem(id, { stage: "authorizing", progress: 0, error: undefined });

      let lastPct = -1;
      let lastStage: UploadItemStage = "authorizing";

      void api
        .uploadFileDirect(
          groupId,
          file,
          (pct, stage) => {
            if (stage === "uploading") {
              if (pct !== lastPct || lastStage !== "uploading") {
                lastPct = pct;
                lastStage = "uploading";
                updateItem(id, { stage: "uploading", progress: pct });
              }
            } else if (stage === "completing" && lastStage !== "completing") {
              lastStage = "completing";
              updateItem(id, { stage: "completing", progress: Math.max(pct, 99) });
            }
          },
          {
            signal: abortController.signal,
            onInitialized: () => {
              // Reveal the floating panel and resolve startUpload so the modal closes immediately!
              setPanelOpen(true);
              updateItem(id, { stage: "uploading", progress: 0 });
              settleInitResolve();
            },
          }
        )
        .then((uploadRes) => {
          const uploadedFile = uploadRes?.file;
          const uploadedId = uploadedFile?.id || uploadedFile?._id;
          const activeUserId = getUserInfo()?.id || getUserInfo()?._id;

          updateItem(id, {
            stage: "completed",
            progress: 100,
            uploadedFileId: uploadedId,
            error: undefined,
          });
          settleInitResolve();

          // Update React Query caches & notify optional callback (works even on a different route!)
          invalidateCachesForCompletedUpload(uploadedFile, groupId);
          if (uploadedFile) {
            try {
              options?.onSuccess?.(uploadedFile, groupId);
            } catch {
              // Non-fatal callback error (e.g. caller unmounted)
            }
          }

          // Background client-side WebP thumbnail generation — never blocks or fails the upload
          if (uploadedId && activeUserId) {
            void (async () => {
              try {
                const thumbnailBlob = await generateClientThumbnail(file);
                if (!thumbnailBlob) return;
                const thumbRes = await api.uploadThumbnail(uploadedId, thumbnailBlob);
                await saveCachedThumbnailBlob(
                  activeUserId,
                  uploadedId,
                  uploadedFile?.thumbnailVersion || 1,
                  thumbnailBlob
                );
                if (thumbRes?.thumbnailUrl) {
                  queryClient.setQueriesData<any>(
                    { queryKey: ["group-files", activeUserId, groupId] },
                    (oldData: any) => {
                      if (!oldData?.pages || !Array.isArray(oldData.pages)) return oldData;
                      return {
                        ...oldData,
                        pages: oldData.pages.map((page: any) => ({
                          ...page,
                          files: (page.files || []).map((f: any) =>
                            (f.id || f._id) === uploadedId
                              ? {
                                  ...f,
                                  thumbnailStatus: "completed",
                                  thumbnailUrl: thumbRes.thumbnailUrl,
                                }
                              : f
                          ),
                        })),
                      };
                    }
                  );
                }
              } catch {
                // Non-fatal: server on-demand thumbnail fallback covers any missed thumbnail
              }
            })();
          }
        })
        .catch((err: any) => {
          const isAbort = err?.name === "AbortError" || abortController.signal.aborted;
          const msg = isAbort ? "Upload cancelled" : err?.message || "Failed to upload file";

          if (!initSettled) {
            // Initialization failed before transfer began: remove from panel & keep modal open
            tasksRef.current.delete(id);
            setItems((prev) => prev.filter((item) => item.id !== id));
            settleInitReject(err);
            return;
          }

          updateItem(id, {
            stage: isAbort ? "cancelled" : "failed",
            error: msg,
          });
          setPanelOpen(true);
        })
        .finally(() => {
          activeCountRef.current = Math.max(0, activeCountRef.current - 1);
          drainQueue();
        });
    },
    [drainQueue, invalidateCachesForCompletedUpload, updateItem]
  );

  const startUpload = useCallback(
    (groupId: string, file: File, options?: StartUploadOptions): Promise<{ id: string }> => {
      const id = `upload_${Date.now()}_${++seqRef.current}`;
      const newItem: UploadItem = {
        id,
        groupId,
        groupName: options?.groupName,
        fileName: file.name,
        fileSize: file.size,
        stage: activeCountRef.current >= MAX_CONCURRENT_UPLOADS ? "queued" : "authorizing",
        progress: 0,
        createdAt: Date.now(),
      };

      setItems((prev) => [newItem, ...prev]);

      if (activeCountRef.current >= MAX_CONCURRENT_UPLOADS) {
        // Queued immediately — show floating panel and let modal close right away
        setPanelOpen(true);
        return new Promise((resolve) => {
          tasksRef.current.set(id, {
            file,
            groupId,
            groupName: options?.groupName,
            onSuccess: options?.onSuccess,
            abortController: new AbortController(),
          });
          queueRef.current.push(() => runTask(id, groupId, file, options));
          resolve({ id });
        });
      }

      return new Promise((resolve, reject) => {
        runTask(id, groupId, file, options, { resolve, reject });
      });
    },
    [runTask]
  );

  const cancelUpload = useCallback(
    (id: string) => {
      const task = tasksRef.current.get(id);
      if (!task) return;
      // Remove from pending queue if queued
      const targetItem = items.find((i) => i.id === id);
      if (targetItem?.stage === "queued") {
        updateItem(id, { stage: "cancelled", error: "Upload cancelled" });
        return;
      }
      task.abortController.abort();
    },
    [items, updateItem]
  );

  const retryUpload = useCallback(
    (id: string) => {
      const task = tasksRef.current.get(id);
      if (!task) return;
      setPanelOpen(true);
      runTask(id, task.groupId, task.file, {
        groupName: task.groupName,
        onSuccess: task.onSuccess,
      });
    },
    [runTask]
  );

  const dismissUpload = useCallback((id: string) => {
    const task = tasksRef.current.get(id);
    if (task && !task.abortController.signal.aborted) {
      // Only remove task metadata if not actively transferring
    }
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (next.length === 0) setPanelOpen(false);
      return next;
    });
    tasksRef.current.delete(id);
  }, []);

  const cancelAllUploads = useCallback(() => {
    queueRef.current = [];
    for (const [id, task] of tasksRef.current.entries()) {
      const target = items.find((i) => i.id === id);
      if (target?.stage === "queued") {
        updateItem(id, { stage: "cancelled", error: "Upload cancelled" });
      } else if (
        target &&
        (target.stage === "authorizing" ||
          target.stage === "uploading" ||
          target.stage === "completing")
      ) {
        task.abortController.abort();
      }
    }
  }, [items, updateItem]);

  const clearFinishedUploads = useCallback(() => {
    setItems((prev) => {
      const next = prev.filter((item) => {
        const isActive =
          item.stage === "queued" ||
          item.stage === "authorizing" ||
          item.stage === "uploading" ||
          item.stage === "completing";
        if (!isActive) {
          tasksRef.current.delete(item.id);
        }
        return isActive;
      });
      if (next.length === 0) setPanelOpen(false);
      return next;
    });
  }, []);

  const dismissAllCompleted = useCallback(() => {
    setItems((prev) => {
      const next = prev.filter((item) => {
        if (item.stage === "completed") {
          tasksRef.current.delete(item.id);
          return false;
        }
        return true;
      });
      if (next.length === 0) setPanelOpen(false);
      return next;
    });
  }, []);

  const closePanel = useCallback(() => {
    // Closing the floating panel NEVER cancels active uploads
    setPanelOpen(false);
  }, []);

  const openPanel = useCallback(() => {
    setPanelOpen(true);
  }, []);

  return (
    <UploadContext.Provider
      value={{
        items,
        panelOpen,
        startUpload,
        cancelUpload,
        cancelAllUploads,
        retryUpload,
        dismissUpload,
        dismissAllCompleted,
        clearFinishedUploads,
        closePanel,
        openPanel,
      }}
    >
      {children}
      <UploadProgressPanel />
    </UploadContext.Provider>
  );
}

export function useUploads() {
  const ctx = useContext(UploadContext);
  if (!ctx) {
    throw new Error("useUploads must be used within an UploadProvider");
  }
  return ctx;
}
