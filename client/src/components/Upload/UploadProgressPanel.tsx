import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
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
  const failedItems = items.filter(
    (i) => i.stage === "failed" || i.stage === "cancelled"
  );

  // Header summary matching Google Drive interaction pattern
  let headerText = "";
  if (activeItems.length > 0) {
    headerText =
      activeItems.length === 1
        ? "Uploading 1 item"
        : `Uploading ${activeItems.length} items`;
  } else if (failedItems.length > 0 && completedItems.length === 0) {
    headerText =
      failedItems.length === 1
        ? "1 upload failed"
        : `${failedItems.length} uploads failed`;
  } else if (completedItems.length > 0 && failedItems.length === 0) {
    headerText =
      completedItems.length === 1
        ? "1 upload complete"
        : `${completedItems.length} uploads complete`;
  } else {
    headerText = `${completedItems.length} complete · ${failedItems.length} failed`;
  }

  // If panel was hidden while uploads remain active, show a compact reopen pill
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
        aria-label="Show upload progress"
      >
        <Upload size={14} strokeWidth={2.2} />
        <span>
          {activeItems.length === 1
            ? `Uploading 1 item · ${avgPct}%`
            : `Uploading ${activeItems.length} items · ${avgPct}%`}
        </span>
      </button>
    );
  }

  return (
    <aside
      className={`upload-panel ${collapsed ? "is-collapsed" : ""}`}
      aria-label="Upload progress"
      role="status"
      aria-live="polite"
    >
      <div className="upload-panel-header">
        <span className="upload-panel-title">{headerText}</span>
        <div className="upload-panel-header-actions">
          <button
            type="button"
            className="upload-panel-icon-btn"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand upload panel" : "Minimize upload panel"}
            title={collapsed ? "Expand" : "Minimize"}
          >
            {collapsed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button
            type="button"
            className="upload-panel-icon-btn"
            onClick={closePanel}
            aria-label="Hide upload panel"
            title="Hide (uploads continue)"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!collapsed && (
        <ul className="upload-panel-list">
          {items.map((item) => {
            const active = isActiveStage(item.stage);
            const isComplete = item.stage === "completed";
            const isFailed =
              item.stage === "failed" || item.stage === "cancelled";

            const statusLabel =
              item.stage === "queued"
                ? "Queued"
                : item.stage === "authorizing"
                ? "Preparing…"
                : item.stage === "completing"
                ? "Finalizing…"
                : item.stage === "uploading"
                ? `${item.progress}%`
                : item.stage === "completed"
                ? "Complete"
                : item.stage === "cancelled"
                ? "Cancelled"
                : item.error || "Upload failed";

            return (
              <li key={item.id} className="upload-panel-item">
                <div
                  className={`upload-panel-file-icon ${
                    isComplete ? "is-complete" : isFailed ? "is-failed" : ""
                  }`}
                  aria-hidden="true"
                >
                  {getFileIcon(item.fileName)}
                </div>

                <div className="upload-panel-item-body">
                  <div className="upload-panel-item-top">
                    <span className="upload-panel-filename" title={item.fileName}>
                      {item.fileName}
                    </span>
                    <span className="upload-panel-status-text">{statusLabel}</span>
                  </div>

                  <div className="upload-panel-item-meta">
                    <span>{formatBytes(item.fileSize)}</span>
                    {item.groupName && (
                      <>
                        <span>·</span>
                        <span className="upload-panel-group">{item.groupName}</span>
                      </>
                    )}
                  </div>

                  {active && (
                    <div
                      className="upload-panel-progress-track"
                      role="progressbar"
                      aria-valuenow={item.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="upload-panel-progress-fill"
                        style={{ width: `${Math.min(100, Math.max(0, item.progress))}%` }}
                      />
                    </div>
                  )}
                </div>

                <div className="upload-panel-item-actions">
                  {active && (
                    <button
                      type="button"
                      className="upload-panel-icon-btn"
                      onClick={() => cancelUpload(item.id)}
                      aria-label={`Cancel ${item.fileName}`}
                      title="Cancel upload"
                    >
                      <X size={15} />
                    </button>
                  )}

                  {isComplete && (
                    <>
                      <CheckCircle2
                        size={17}
                        className="upload-panel-check"
                        aria-label="Uploaded"
                      />
                      <button
                        type="button"
                        className="upload-panel-icon-btn"
                        onClick={() => dismissUpload(item.id)}
                        aria-label={`Dismiss ${item.fileName}`}
                        title="Dismiss"
                      >
                        <X size={14} />
                      </button>
                    </>
                  )}

                  {isFailed && (
                    <>
                      <AlertCircle
                        size={16}
                        className="upload-panel-error-icon"
                        aria-label="Failed"
                      />
                      <button
                        type="button"
                        className="upload-panel-icon-btn"
                        onClick={() => retryUpload(item.id)}
                        aria-label={`Retry ${item.fileName}`}
                        title="Retry upload"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        type="button"
                        className="upload-panel-icon-btn"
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
