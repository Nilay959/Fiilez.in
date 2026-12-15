import React, { useState } from "react";
import {
  AlertCircle,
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
}: {
  percent: number;
  label: string;
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(percent)));
  const offset = RING_CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <div
      className="upload-ring-wrap"
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg
        width={RING_SIZE}
        height={RING_SIZE}
        viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
        className="upload-ring-svg"
        aria-hidden="true"
      >
        <circle
          className="upload-ring-track"
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          fill="none"
          strokeWidth={RING_STROKE}
        />
        <circle
          className="upload-ring-arc"
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          fill="none"
          strokeWidth={RING_STROKE}
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
        />
      </svg>
      <span className="upload-ring-text">{clamped}%</span>
    </div>
  );
}

export function UploadProgressPanel() {
  const {
    items,
    panelOpen,
    cancelUpload,
    retryUpload,
    dismissUpload,
    closePanel,
    openPanel,
  } = useUploads();
  const [collapsed, setCollapsed] = useState(false);

  if (items.length === 0) return null;

  const activeItems = items.filter((i) => isActiveStage(i.stage));
  const completedItems = items.filter((i) => i.stage === "completed");
  const failedItems = items.filter((i) => i.stage === "failed");
  const cancelledItems = items.filter((i) => i.stage === "cancelled");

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

  // When hidden while uploads remain active, keep a compact reopen pill
  if (!panelOpen) {
    if (activeItems.length === 0) return null;
    const avgPct = Math.round(
      activeItems.reduce((sum, i) => sum + i.progress, 0) / activeItems.length
    );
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
