import React, { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Users,
  ShieldCheck,
  AlertCircle,
  Clock,
  Ban,
  CheckCircle2,
  ArrowLeft,
  ExternalLink,
  LogIn,
  RefreshCw,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { useToast } from "../components/Toast/ToastContext";
import { api, GroupInvitationPreview, User } from "../services/api";
import { invalidateGroupCaches } from "../utils/clientCache";

interface InvitePreviewPageProps {
  token: string;
  user: User | null;
  isAuthenticated: boolean;
  onNavigate: (path: string, replace?: boolean) => void;
}

export function InvitePreviewPage({
  token,
  user,
  isAuthenticated,
  onNavigate,
}: InvitePreviewPageProps) {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<GroupInvitationPreview | null>(null);
  const [loadError, setLoadError] = useState("");
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [joinedGroupId, setJoinedGroupId] = useState<string | null>(null);
  const joinLockRef = useRef(false);

  const userId = user?.id || user?._id || null;

  const fetchPreview = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const data = await api.getInvitationPreview(token);
      setPreview(data);
    } catch (err: any) {
      setLoadError(err?.message || "Unable to load invitation details. Please check your connection and try again.");
      setPreview(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPreview();
    // Re-fetch when authentication state changes (e.g., returning from login or switching users)
  }, [token, isAuthenticated, userId]);

  const preserveInviteAndNavigate = (authPath: "/login" | "/register") => {
    try {
      sessionStorage.setItem("redirect_after_login", `/invite/${encodeURIComponent(token)}`);
    } catch {
      // Ignore storage errors
    }
    onNavigate(authPath);
  };

  const handleJoinGroup = async () => {
    if (!isAuthenticated) {
      preserveInviteAndNavigate("/login");
      return;
    }

    if (joining || joinLockRef.current) return;
    joinLockRef.current = true;
    setJoining(true);
    setJoinError("");

    try {
      const res = await api.joinByInvitationToken(token);
      const targetGroupId = res.group?.id || res.group?._id;

      invalidateGroupCaches(queryClient, userId);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["groups"] }),
        queryClient.invalidateQueries({ queryKey: ["group-count"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] }),
      ]);

      setJoinedGroupId(targetGroupId || null);
      showToast({
        type: "success",
        title: res.alreadyMember ? "Already a member" : "Joined group",
        message: res.message || `Welcome to ${res.group?.name || "the group"}!`,
      });

      if (targetGroupId) {
        setTimeout(() => {
          onNavigate(`/app/groups/${targetGroupId}`, true);
        }, 450);
      } else {
        onNavigate("/app", true);
      }
    } catch (err: any) {
      const msg = err?.message || "Failed to join group. Please try again.";
      setJoinError(msg);
      showToast({
        type: "error",
        title: "Could not join group",
        message: msg,
      });
    } finally {
      joinLockRef.current = false;
      setJoining(false);
    }
  };

  const handleCancel = () => {
    onNavigate(isAuthenticated ? "/app" : "/");
  };

  const renderStatusCard = () => {
    if (loading) {
      return (
        <div className="invite-card-body invite-center-state">
          <div className="spinner" style={{ width: 28, height: 28 }} />
          <p className="invite-muted-text" style={{ marginTop: 14 }}>
            Verifying group invitation...
          </p>
        </div>
      );
    }

    if (loadError) {
      return (
        <div className="invite-card-body invite-center-state">
          <div className="invite-status-icon error">
            <AlertCircle size={24} />
          </div>
          <h2 className="invite-title">Connection Issue</h2>
          <p className="invite-desc">{loadError}</p>
          <div className="invite-actions-stack">
            <button type="button" className="invite-btn-primary" onClick={() => void fetchPreview()}>
              <RefreshCw size={16} />
              <span>Retry</span>
            </button>
            <button type="button" className="invite-btn-secondary" onClick={handleCancel}>
              <ArrowLeft size={16} />
              <span>{isAuthenticated ? "Go to Dashboard" : "Back to Home"}</span>
            </button>
          </div>
        </div>
      );
    }

    if (!preview || !preview.ok) {
      const code = preview?.code || "INVITATION_INVALID";
      const isExpired = code === "INVITATION_EXPIRED";
      const isRevoked = code === "INVITATION_REVOKED";

      const title = isExpired
        ? "Invitation Expired"
        : isRevoked
          ? "Invitation Unavailable"
          : code === "GROUP_UNAVAILABLE"
            ? "Group Unavailable"
            : "Invalid Invitation Link";

      return (
        <div className="invite-card-body invite-center-state">
          <div className="invite-status-icon error">
            {isExpired ? <Clock size={24} /> : isRevoked ? <Ban size={24} /> : <AlertCircle size={24} />}
          </div>
          {preview?.group?.name && (
            <span className="invite-group-pill-small">{preview.group.name}</span>
          )}
          <h2 className="invite-title">{title}</h2>
          <p className="invite-desc">
            {preview?.message || "This group invitation link is invalid, expired, or has been revoked."}
          </p>
          <div className="invite-actions-stack">
            <button type="button" className="invite-btn-secondary" onClick={handleCancel}>
              <ArrowLeft size={16} />
              <span>{isAuthenticated ? "Go to Dashboard" : "Back to Home"}</span>
            </button>
            {!isAuthenticated && (
              <button
                type="button"
                className="invite-btn-primary"
                onClick={() => onNavigate("/login")}
              >
                <LogIn size={16} />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      );
    }

    const group = preview.group;
    const memberCount = group?.memberCount ?? 1;
    const isFull = preview.code === "GROUP_FULL" && !preview.alreadyMember;

    if (joinedGroupId) {
      return (
        <div className="invite-card-body invite-center-state">
          <div className="invite-status-icon success">
            <CheckCircle2 size={26} />
          </div>
          <h2 className="invite-title">You&apos;re in!</h2>
          <p className="invite-desc">
            Successfully joined <strong>{group?.name}</strong>. Opening group workspace...
          </p>
          <button
            type="button"
            className="invite-btn-primary"
            onClick={() => onNavigate(`/app/groups/${joinedGroupId}`, true)}
          >
            <ExternalLink size={16} />
            <span>Open Group Now</span>
          </button>
        </div>
      );
    }

    return (
      <div className="invite-card-body">
        <div className="invite-group-header">
          <div className="invite-group-avatar" aria-hidden="true">
            {group?.initials || "FS"}
          </div>
          <span className="invite-badge-tag">
            {preview.alreadyMember ? (
              <span className="invite-status-pill member">
                <CheckCircle2 size={13} />
                Already a Member
              </span>
            ) : isFull ? (
              <span className="invite-status-pill full">Group Full</span>
            ) : (
              <span className="invite-status-pill active">Group Invitation</span>
            )}
          </span>
          <h1 className="invite-title">{group?.name}</h1>
          <p className="invite-desc">
            {group?.description?.trim()
              ? group.description
              : "Academic collaboration workspace on FileShare."}
          </p>
        </div>

        <div className="invite-meta-box">
          <div className="invite-meta-item">
            <Users size={15} />
            <span>
              {memberCount} {memberCount === 1 ? "member" : "members"}
            </span>
          </div>
          <div className="invite-meta-divider" />
          <div className="invite-meta-item">
            <ShieldCheck size={15} />
            <span>Admin: {group?.ownerName || "Group Admin"}</span>
          </div>
        </div>

        {joinError && (
          <div className="invite-inline-error" role="alert">
            <AlertCircle size={15} />
            <span>{joinError}</span>
          </div>
        )}

        {preview.alreadyMember && preview.groupId ? (
          <div className="invite-actions-row">
            <button type="button" className="invite-btn-secondary" onClick={handleCancel}>
              Go Back
            </button>
            <button
              type="button"
              className="invite-btn-primary"
              onClick={() => onNavigate(`/app/groups/${preview.groupId}`, true)}
            >
              <ExternalLink size={16} />
              <span>Open Group</span>
            </button>
          </div>
        ) : isFull ? (
          <div className="invite-actions-stack">
            <div className="invite-inline-error" role="status">
              <AlertCircle size={15} />
              <span>This group has reached its maximum member limit.</span>
            </div>
            <button type="button" className="invite-btn-secondary" onClick={handleCancel}>
              <ArrowLeft size={16} />
              <span>{isAuthenticated ? "Back to Dashboard" : "Back to Home"}</span>
            </button>
          </div>
        ) : (
          <>
            <div className="invite-actions-row">
              <button
                type="button"
                className="invite-btn-secondary"
                onClick={handleCancel}
                disabled={joining}
              >
                Cancel
              </button>
              <button
                type="button"
                className="invite-btn-primary"
                onClick={() => void handleJoinGroup()}
                disabled={joining}
              >
                {joining ? (
                  <>
                    <span className="mini-spinner" />
                    <span>Joining...</span>
                  </>
                ) : isAuthenticated ? (
                  <span>Join Group</span>
                ) : (
                  <>
                    <LogIn size={16} />
                    <span>Join Group</span>
                  </>
                )}
              </button>
            </div>
            {!isAuthenticated && (
              <p className="invite-auth-hint">
                You&apos;ll sign in first and return here to confirm joining.{" "}
                <button
                  type="button"
                  className="invite-link-btn"
                  onClick={() => preserveInviteAndNavigate("/register")}
                >
                  Create an account
                </button>
              </p>
            )}
          </>
        )}
      </div>
    );
  };

  return (
    <div className="invite-page-shell">
      <div className="invite-card">
        <div className="invite-card-top">
          <button
            type="button"
            className="invite-brand-btn"
            onClick={() => onNavigate(isAuthenticated ? "/app" : "/")}
            aria-label="FileShare Home"
          >
            <BrandLogo size={28} />
            <span className="invite-brand-name">FileShare</span>
          </button>
        </div>
        {renderStatusCard()}
      </div>
    </div>
  );
}
