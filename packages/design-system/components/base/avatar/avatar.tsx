"use client";

/** avatar review implementation; contract: ./spec.json (ARCHITECTURE §4). */

import "./avatar.css";
import * as React from "react";
import { Avatar as AvatarPrimitive } from "radix-ui";

import { cn } from "@vsp/design-system/lib/utils";

interface AvatarPresentationProps { presentation?: "control" | "surface" }

function Avatar({
  presentation,
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & AvatarPresentationProps & {
  /** Selects default, small or large avatar dimensions. */
  size?: "default" | "sm" | "lg";
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-surface-avatar={presentation === "surface" || undefined}
      className={cn(
        "group/avatar vp-avatar-root",
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("vp-avatar-image", className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "vp-avatar-fallback",
        className
      )}
      {...props}
    />
  );
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "vp-avatar-badge",
        className
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, presentation, ...props }: React.ComponentProps<"div"> & AvatarPresentationProps) {
  return (
    <div
      data-slot="avatar-group"
      data-surface-avatar={presentation === "surface" || undefined}
      className={cn(
        "group/avatar-group vp-avatar-group",
        className
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className, presentation,
  ...props
}: React.ComponentProps<"div"> & AvatarPresentationProps) {
  return (
    <div
      data-slot="avatar-group-count"
      data-surface-avatar={presentation === "surface" || undefined}
      className={cn(
        "vp-avatar-count",
        className
      )}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
};


/** Surface-backed avatars use muted surface text and the page color between group members. */
export function SurfaceAvatar(props: React.ComponentProps<typeof Avatar>) {
  return <Avatar presentation="surface" {...props} />;
}
export function SurfaceAvatarGroup(props: React.ComponentProps<typeof AvatarGroup>) {
  return <AvatarGroup presentation="surface" {...props} />;
}
export function SurfaceAvatarGroupCount(props: React.ComponentProps<typeof AvatarGroupCount>) {
  return <AvatarGroupCount presentation="surface" {...props} />;
}

export interface RecipientAvatarProps {
  initials: string;
  size?: "inline" | "compact" | "default" | "profile";
  variant?: "default" | "bank";
}

export function RecipientAvatar({ initials, size = "default", variant = "default" }: RecipientAvatarProps) {
  return <div data-slot="avatar-recipient" data-size={size} data-variant={variant}>{initials}</div>;
}
