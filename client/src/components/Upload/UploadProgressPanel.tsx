import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  File as FileIcon,
  FileImage,
  FileText,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { UploadItem, useUploads } from "./UploadContext";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext)) {
    return <FileImage size={16} strokeWidth={2} />;
  }
  if (["pdf", "doc", "docx", "txt", "md", "ppt", "pptx"].includes(ext)) {
    return <FileText size={16} strokeWidth={2} />;
  }
  return <FileIcon size={16} strokeWidth={2} />;
}

function isActiveStage(stage: UploadItem["stage"]) {
  return (
    stage === "queued" ||
    stage === "authorizing" ||
    stage === "uploading" ||
    stage === "completing"
  );
}

const RING_SIZE = 32;
const RING_STROKE = 2.6;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function CircularProgressRing({
  percent,
  label,
  size = RING_SIZE,
  stroke = RING_STROKE,
  centerIcon,
}: {
  percent: number;
  label: string;
  size?: number;
  stroke?: number;
  centerIcon?: React.ReactNode;
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(percent)));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);

  return (
    <div
      className="upload-ring-wrap"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="upload-ring-svg"
        aria-hidden="true"
      >
        <circle
          className="upload-ring-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className="upload-ring-arc"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="upload-ring-text">
        {centerIcon ? centerIcon : `${clamped}%`}
      </span>
    </div>
  );
}

function useIsMobileUploadViewport() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 768px)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return isMobile;
}

export function UploadProgressPanel() {
  const {
    items,
    panelOpen,
    cancelUpload,
    cancelAllUploads,
    retryUpload,
    dismissUpload,
    clearFinishedUploads,
    closePanel,
    openPanel,
  } = useUploads();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const isMobile = useIsMobileUploadViewport();

  const activeItems = items.filter((i) => isActiveStage(i.stage));
  const completedItems = items.filter((i) => i.stage === "completed");
  const failedItems = items.filter((i) => i.stage === "failed");
  const cancelledItems = items.filter((i) => i.stage === "cancelled");
  const hasVisibleTransfer = activeItems.some((i) => i.stage !== "authorizing");

  const showMobileDock = Boolean(
    isMobile &&
      items.length > 0 &&
      (panelOpen || hasVisibleTransfer)
  );

  useEffect(() => {
    if (items.length === 0) {
      setMobileSheetOpen(false);
    }
  }, [items.length]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("fs-has-mobile-upload-dock", showMobileDock && !mobileSheetOpen);
    document.body.classList.toggle("fs-has-mobile-upload-sheet", showMobileDock && mobileSheetOpen);
    return () => {
      document.body.classList.remove("fs-has-mobile-upload-dock");
      document.body.classList.remove("fs-has-mobile-upload-sheet");
    };
  }, [showMobileDock, mobileSheetOpen]);

  useEffect(() => {
    if (!isMobile || !mobileSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileSheetOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobile, mobileSheetOpen]);

  if (items.length === 0) return null;

  let headerText = "Uploads";
  let headerSub = "";

  if (activeItems.length > 0) {
    headerText = "Uploads";
    if (completedItems.length > 0) {
      headerSub = `${completedItems.length} of ${items.length} completed`;
    } else if (activeItems.length === 1) {
      headerSub = "Uploading 1 item";
    } else {
      headerSub = `Uploading ${activeItems.length} items`;
    }
  } else if (completedItems.length > 0 && failedItems.length === 0 && cancelledItems.length === 0) {
    headerText =
      completedItems.length === 1
        ? "1 upload complete"
        : `${completedItems.length} uploads complete`;
  } else if (failedItems.length > 0 && completedItems.length === 0) {
    headerText =
      failedItems.length === 1
        ? "1 upload failed"
        : `${failedItems.length} uploads failed`;
  } else if (cancelledItems.length > 0 && completedItems.length === 0 && failedItems.length === 0) {
    headerText =
      cancelledItems.length === 1
        ? "1 upload cancelled"
        : `${cancelledItems.length} uploads cancelled`;
  } else {
    headerText = "Uploads";
    headerSub = `${completedItems.length} of ${items.length} completed`;
  }

  const avgPct =
    activeItems.length > 0
      ? Math.round(activeItems.reduce((sum, i) => sum + i.progress, 0) / activeItems.length)
      : 100;

  // MOBILE VIEW (<= 768px): Google Drive-style bottom bar + expandable full-screen Uploads sheet
  if (isMobile) {
    if (!showMobileDock) return null;

    if (mobileSheetOpen) {
      const renderMobileRow = (item: UploadItem) => {
        const isQueued = item.stage === "queued";
        const isTransferring =
          item.stage === "authorizing" ||
          item.stage === "uploading" ||
          item.stage === "completing";
        const isComplete = item.stage === "completed";
        const isFailed = item.stage === "failed";
        const isCancelled = item.stage === "cancelled";

        const pct = item.stage === "authorizing" ? 0 : Math.min(100, Math.max(0, Math.round(item.progress)));
        const subline = isFailed
          ? item.error || "Upload failed"
          : isCancelled
          ? `Cancelled · ${formatBytes(item.fileSize)}`
          : isQueued
          ? `Waiting to upload · ${formatBytes(item.fileSize)}${item.groupName ? ` · ${item.groupName}` : ""}`
          : isTransferring
          ? `${pct}% of ${formatBytes(item.fileSize)}${item.groupName ? ` · ${item.groupName}` : ""}`
          : `Uploaded · ${formatBytes(item.fileSize)}${item.groupName ? ` · ${item.groupName}` : ""}`;

        return (
          <li key={item.id} className="upload-mobile-sheet-item">
            <div className="upload-mobile-sheet-leading" aria-hidden="true">
              {isTransferring ? (
                <CircularProgressRing
                  percent={pct}
                  size={40}
                  stroke={2.6}
                  label={`Uploading ${item.fileName}: ${pct}%`}
                  centerIcon={getFileIcon(item.fileName)}
                />
              ) : isFailed ? (
                <div className="upload-mobile-sheet-icon is-failed">
                  <AlertCircle size={18} />
                </div>
              ) : (
                <div className={`upload-mobile-sheet-icon ${isComplete ? "is-complete" : ""}`}>
                  {getFileIcon(item.fileName)}
                  {isComplete && (
                    <span className="upload-mobile-sheet-check-dot" aria-hidden="true">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="upload-mobile-sheet-body">
              <span className="upload-mobile-sheet-name" title={item.fileName}>
                {item.fileName}
              </span>
              <span className={`upload-mobile-sheet-meta ${isFailed ? "is-error" : ""}`}>
                {subline}
              </span>
            </div>

            <div className="upload-mobile-sheet-actions">
              {(isTransferring || isQueued) && (
                <button
                  type="button"
                  className="upload-mobile-row-btn"
                  onClick={() => cancelUpload(item.id)}
                  aria-label={`Cancel ${item.fileName}`}
                >
                  <X size={18} />
                </button>
              )}
              {(isFailed || isCancelled) && (
                <>
                  <button
                    type="button"
                    className="upload-mobile-row-btn"
                    onClick={() => retryUpload(item.id)}
                    aria-label={`Retry ${item.fileName}`}
                  >
                    <RotateCcw size={17} />
                  </button>
                  <button
                    type="button"
                    className="upload-mobile-row-btn"
                    onClick={() => dismissUpload(item.id)}
                    aria-label={`Dismiss ${item.fileName}`}
                  >
                    <X size={18} />
                  </button>
                </>
              )}
              {isComplete && (
                <button
                  type="button"
                  className="upload-mobile-row-btn"
                  onClick={() => dismissUpload(item.id)}
                  aria-label={`Dismiss ${item.fileName}`}
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </li>
        );
      };

      const finishedItems = items.filter((i) => !isActiveStage(i.stage));

      return (
        <div
          className="upload-mobile-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Uploads"
        >
          <header className="upload-mobile-sheet-header">
            <div className="upload-mobile-sheet-header-left">
              <button
                type="button"
                className="upload-mobile-sheet-back"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Back to workspace"
              >
                <ArrowLeft size={20} />
              </button>
              <h2>Uploads</h2>
            </div>

            {activeItems.length > 0 ? (
              <button
                type="button"
                className="upload-mobile-sheet-header-action"
                onClick={cancelAllUploads}
              >
                Cancel all
              </button>
            ) : (
              <button
                type="button"
                className="upload-mobile-sheet-header-action is-neutral"
                onClick={() => {
                  clearFinishedUploads();
                  setMobileSheetOpen(false);
                }}
              >
                Clear all
              </button>
            )}
          </header>

          <div className="upload-mobile-sheet-scroll">
            {activeItems.length > 0 && (
              <section className="upload-mobile-sheet-section">
                <h3 className="upload-mobile-sheet-section-title">Uploading now</h3>
                <ul className="upload-mobile-sheet-list">
                  {activeItems.map(renderMobileRow)}
                </ul>
              </section>
            )}

            {finishedItems.length > 0 && (
              <section className="upload-mobile-sheet-section">
                <h3 className="upload-mobile-sheet-section-title">
                  {activeItems.length > 0 ? "Recent" : "Today"}
                </h3>
                <ul className="upload-mobile-sheet-list">
                  {finishedItems.map(renderMobileRow)}
                </ul>
              </section>
            )}
          </div>
        </div>
      );
    }

    const isAllDone = activeItems.length === 0 && failedItems.length === 0 && completedItems.length > 0;
    const isAllFailed = activeItems.length === 0 && failedItems.length > 0;
    const dockPrimaryTitle =
      activeItems.length > 0
        ? activeItems.length === 1
          ? "Uploading 1 file"
          : `Uploading ${activeItems.length} files`
        : headerText;
    const dockSubtitle =
      activeItems.length > 0
        ? completedItems.length > 0
          ? `${avgPct}% · ${completedItems.length} of ${items.length} completed`
          : `${avgPct}% uploaded`
        : isAllFailed
        ? "Tap to retry or dismiss"
        : "";

    return (
      <aside
        className="upload-mobile-dock"
        role="status"
        aria-live="polite"
        aria-label="Upload progress"
        onClick={() => setMobileSheetOpen(true)}
      >
        {activeItems.length > 0 && (
          <div className="upload-mobile-dock-progress" aria-hidden="true">
            <div
              className="upload-mobile-dock-progress-fill"
              style={{ width: `${Math.max(4, avgPct)}%` }}
            />
          </div>
        )}

        <div className="upload-mobile-dock-icon" aria-hidden="true">
          {activeItems.length > 0 ? (
            <span className="upload-mobile-dock-badge is-active">
              <Upload size={16} strokeWidth={2.2} />
            </span>
          ) : isAllDone ? (
            <span className="upload-mobile-dock-badge is-done">
              <Check size={14} strokeWidth={2.8} />
            </span>
          ) : isAllFailed ? (
            <span className="upload-mobile-dock-badge is-failed">
              <AlertCircle size={17} />
            </span>
          ) : (
            <span className="upload-mobile-dock-badge is-neutral">
              <X size={15} />
            </span>
          )}
        </div>

        <div className="upload-mobile-dock-copy">
          <span className="upload-mobile-dock-title">{dockPrimaryTitle}</span>
          {dockSubtitle && (
            <span className="upload-mobile-dock-sub">{dockSubtitle}</span>
          )}
        </div>

        <div className="upload-mobile-dock-actions">
          {activeItems.length === 0 && (
            <button
              type="button"
              className="upload-mobile-dock-btn"
              onClick={(e) => {
                e.stopPropagation();
                clearFinishedUploads();
                closePanel();
              }}
              aria-label="Dismiss upload summary"
            >
              <X size={18} />
            </button>
          )}
          <button
            type="button"
            className="upload-mobile-dock-btn is-expand"
            onClick={(e) => {
              e.stopPropagation();
              setMobileSheetOpen(true);
            }}
            aria-label="Open uploads list"
          >
            <ChevronUp size={18} />
          </button>
        </div>
      </aside>
    );
  }

  // DESKTOP / LAPTOP / TABLET (> 768px): Unchanged floating corner panel & pill
  if (!panelOpen) {
    if (!hasVisibleTransfer) return null;
    return (
      <button
        type="button"
        className="upload-panel-pill"
        onClick={openPanel}
        aria-label="Show uploads"
      >
        <Upload size={14} strokeWidth={2} />
        <span>
          {activeItems.length === 1
            ? `Uploads · ${avgPct}%`
            : `${activeItems.length} uploading · ${avgPct}%`}
        </span>
      </button>
    );
  }

  return (
    <aside
      className={`upload-panel ${collapsed ? "is-collapsed" : ""}`}
      aria-label="Uploads"
      role="status"
      aria-live="polite"
    >
      <div className="upload-panel-header">
        <div className="upload-panel-title-wrap">
          <span className="upload-panel-title">{headerText}</span>
          {headerSub && (
            <span className="upload-panel-subtitle">{headerSub}</span>
          )}
        </div>
        <div className="upload-panel-header-actions">
          <button
            type="button"
            className="upload-panel-icon-btn"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand uploads" : "Collapse uploads"}
            aria-expanded={!collapsed}
            title={collapsed ? "Expand" : "Collapse"}
          >
            {collapsed ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          <button
            type="button"
            className="upload-panel-icon-btn"
            onClick={closePanel}
            aria-label="Close upload notification"
            title="Hide (uploads continue)"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {!collapsed && (
        <ul className="upload-panel-list">
          {items.map((item) => {
            const isQueued = item.stage === "queued";
            const isTransferring =
              item.stage === "authorizing" ||
              item.stage === "uploading" ||
              item.stage === "completing";
            const isComplete = item.stage === "completed";
            const isFailed = item.stage === "failed";
            const isCancelled = item.stage === "cancelled";

            return (
              <li key={item.id} className="upload-panel-item">
                <div className="upload-panel-file-icon" aria-hidden="true">
                  {getFileIcon(item.fileName)}
                </div>

                <div className="upload-panel-item-body">
                  <span className="upload-panel-filename" title={item.fileName}>
                    {item.fileName}
                  </span>
                  <span
                    className={`upload-panel-meta ${isFailed ? "is-error" : ""}`}
                    title={isFailed && item.error ? item.error : undefined}
                  >
                    {isFailed
                      ? item.error || "Upload failed"
                      : isCancelled
                      ? "Cancelled"
                      : formatBytes(item.fileSize)}
                  </span>
                </div>

                <div className="upload-panel-item-right">
                  {isQueued && (
                    <>
                      <span className="upload-panel-queued">Queued</span>
                      <button
                        type="button"
                        className="upload-panel-row-action"
                        onClick={() => cancelUpload(item.id)}
                        aria-label={`Cancel ${item.fileName}`}
                        title="Cancel"
                      >
                        <X size={14} />
                      </button>
                    </>
                  )}

                  {isTransferring && (
                    <>
                      <CircularProgressRing
                        percent={item.stage === "authorizing" ? 0 : item.progress}
                        label={`Uploading ${item.fileName}: ${item.progress}%`}
                      />
                      <button
                        type="button"
                        className="upload-panel-row-action upload-panel-cancel-btn"
                        onClick={() => cancelUpload(item.id)}
                        aria-label={`Cancel ${item.fileName}`}
                        title="Cancel upload"
                      >
                        <X size={14} />
                      </button>
                    </>
                  )}

                  {isComplete && (
                    <>
                      <span
                        className="upload-panel-check-circle"
                        role="img"
                        aria-label="Upload complete"
                      >
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <button
                        type="button"
                        className="upload-panel-row-action upload-panel-dismiss-hover"
                        onClick={() => dismissUpload(item.id)}
                        aria-label={`Dismiss ${item.fileName}`}
                        title="Dismiss"
                      >
                        <X size={13} />
                      </button>
                    </>
                  )}

                  {isFailed && (
                    <>
                      <span
                        className="upload-panel-error-circle"
                        role="img"
                        aria-label="Upload failed"
                      >
                        <AlertCircle size={16} />
                      </span>
                      <button
                        type="button"
                        className="upload-panel-row-action"
                        onClick={() => retryUpload(item.id)}
                        aria-label={`Retry ${item.fileName}`}
                        title="Retry"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        type="button"
                        className="upload-panel-row-action"
                        onClick={() => dismissUpload(item.id)}
                        aria-label={`Dismiss ${item.fileName}`}
                        title="Dismiss"
                      >
                        <X size={14} />
                      </button>
                    </>
                  )}

                  {isCancelled && (
                    <>
                      <button
                        type="button"
                        className="upload-panel-row-action"
                        onClick={() => retryUpload(item.id)}
                        aria-label={`Retry ${item.fileName}`}
                        title="Retry"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        type="button"
                        className="upload-panel-row-action"
                        onClick={() => dismissUpload(item.id)}
                        aria-label={`Dismiss ${item.fileName}`}
                        title="Dismiss"
                      >
                        <X size={14} />
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
