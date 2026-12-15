/* Reads semantic tokens; renders Header and its slots. Contract: ./spec.json; ARCHITECTURE §4. */
import * as React from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft02Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
import './header.css';
import { cn } from '@vsp/design-system/lib/utils';
import { Tab } from "../tab/tab";
import { TextButton } from "../../base/text-button/text-button";

export interface StatusBarProps {
  surface?: "club" | "payment";
  /** Compatibility status artwork variant. */
  variant?: 'default' | 'vp';
  /** Uses white status artwork. */
  white?: boolean;
}

export function StatusBar({ variant = 'default', white = false, surface }: StatusBarProps) {
  void variant;
  return (
    <div
      data-slot="header-status-bar"
      className="vp-header-status-bar"
      data-white={white || undefined}
      aria-hidden="true"
      data-status-bar={surface !== "club" || undefined}
      data-status-surface={surface}
    >
      <span
        data-slot="header-status-time"
        className="vp-header-status-time"
      >
        9:41
      </span>

      <div data-slot="header-status-icons" className="vp-header-status-icons">
        <svg
          data-slot="header-status-signal"
          viewBox="0 0 17 12"
          fill="currentColor"
        >
          <rect x="0" y="8" width="3" height="4" rx="0.5" />
          <rect x="4" y="5" width="3" height="7" rx="0.5" />
          <rect x="8" y="2" width="3" height="10" rx="0.5" />
          <rect x="12" y="0" width="3" height="12" rx="0.5" />
        </svg>

        <svg
          data-slot="header-status-wifi"
          viewBox="0 0 16 12"
          fill="none"
        >
          <path d="M8 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="currentColor" />
          <path d="M4.5 7.5a5 5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M2 5a8 8 0 0 1 12 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>

        <div data-slot="header-status-battery" className="vp-header-status-battery">
          <div data-slot="header-status-battery-frame" className="vp-header-status-battery-frame">
            <div data-slot="header-status-battery-fill" className="vp-header-status-battery-fill" />
          </div>
          <div data-slot="header-status-battery-cap" className="vp-header-status-battery-cap" />
        </div>
      </div>
    </div>
  );
}

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** SearchBar only: compatibility wrapper class hook. */
  wrapperClassName?: string;
  /** SearchBar only: optional trailing action label. */
  actionLabel?: string;
  /** SearchBar only: called when the action is pressed. */
  onAction?: () => void;
}

function SearchBar({ wrapperClassName, className, actionLabel, onAction, ...props }: SearchBarProps) {
  return (
    <div
      data-slot="header-search"
      className={cn(
        'vp-header-search',
        wrapperClassName
      )}
    >
      <div
        data-slot="header-search-field"
        className="vp-header-search-field"
      >
        <svg
          data-slot="header-search-icon"
          viewBox="0 0 24 24"
          fill="none"
          className="vp-header-search-icon"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="m16.5 16.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <input
          data-slot="header-search-input"
          type="search"
          className={cn(
            'vp-header-search-input',
            'typo-title-xs-subtle',
            className
          )}
          {...props}
        />
      </div>

      {actionLabel && (
        <TextButton
          data-slot="header-search-action"
          size={24}
          variant="secondary"
          label={actionLabel ?? ''}
          onClick={onAction}
          className="shrink-0"
        />
      )}
    </div>
  );
}

export interface TabItem {
  /** Visible tab label. */
  label: string;
  /** Stable tab value. */
  value: string;
}

export interface TabBarProps {
  /** Items with label and value. */
  /** Tabs to render. */
  tabs: TabItem[];
  /** activeTab */
  /** Currently selected tab value. */
  activeTab?: string;
  /** Callback receiving selected value. */
  /** Called when a tab is selected. */
  onTabChange?: (value: string) => void;
  /** Compatibility class hook; new callers must not override component spacing or color. */
  className?: string;
}

function TabBar({ tabs, activeTab, onTabChange, className }: TabBarProps) {
  // Figma: [VSP] Tab Primary size 40 instance — compose the library Tab
  return (
    <Tab
      data-slot="header-tabs"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={onTabChange}
      variant="primary"
      size="40"
      className={className}
    />
  );
}

export function HeaderStatusChrome({ assetBase }: { assetBase: string }) {
  const image = (file: string) => `${assetBase}/${file}`;
  return <div data-slot="header-preview-status" className="vp-header-preview-status" aria-hidden="true">
    <img src={image('d0fc0.svg')} alt="" />
    <span className="vp-header-preview-signals">
      <img src={image('a5617.svg')} alt="" /><img src={image('36ac4.svg')} alt="" />
      <span className="vp-header-preview-battery">
        <img src={image('87533.svg')} alt="" /><img className="vp-header-preview-capacity" src={image('09165.svg')} alt="" />
        <img className="vp-header-preview-cap" src={image('73c05.svg')} alt="" />
      </span>
    </span>
  </div>;
}

export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** VinClub compatibility navigation and preview chrome. */
  onBack?: () => void;
  backLabel?: string;
  icon?: 'back' | 'close';
  backIcon?: React.ReactNode;
  statusChrome?: React.ReactNode;
  /** Selects the navigation and expanded-title arrangement. */
  variant?: 'default' | 'large-title' | 'large-title-28' | 'only-title' | 'vp-header';

  /** Shows the standard surface in the default text theme. */
  background?: boolean;
  /** Shows the navigation row. */
  showNavigationBar?: boolean;
  /** Selects default or white foregrounds. */
  textTheme?: 'default' | 'white';
  /** Sets the centered navigation title. */
  title?: string;

  /** React node for expanded title. */
  largeTitle?: React.ReactNode;

  /** React node below expanded title. */
  description?: React.ReactNode;

  /** Caller-owned accessible back control; minimum size-touch-target. */
  leading?: React.ReactNode;

  /** Centered control in the wallet navigation row, between the two actions. */
  centerControl?: React.ReactNode;

  /** Caller-owned trailing action control. */
  trailing?: React.ReactNode;

  /** Shows the embedded search field. */
  showSearch?: boolean;
  /** Inherited input props plus wrapperClassName, actionLabel and onAction. */
  searchProps?: SearchBarProps;
  /** Items with label and value. */
  /** Tabs to render. */
  tabs?: TabItem[];
  /** activeTab */
  /** Currently selected tab value. */
  activeTab?: string;
  /** Callback receiving selected value. */
  /** Called when a tab is selected. */
  onTabChange?: (value: string) => void;

  /** Shows the decorative system status bar. */
  showStatusBar?: boolean;

  /** Compatibility typography selection; prototype defaults true. */
  hostTypography?: boolean;
}

function Header({
  variant = 'default',
  onBack, backLabel = 'Quay lại', icon = 'back', backIcon, statusChrome, children,
  title,
  largeTitle,
  description,
  leading,
  trailing,
  centerControl,
  showSearch,
  searchProps,
  tabs,
  activeTab,
  onTabChange,
  showStatusBar = true,
  background = true,
  showNavigationBar = true,
  textTheme = 'default',
  hostTypography = false,
  className,
  ...props
}: HeaderProps) {
  if (onBack) {
    return <header data-slot="header" data-vsp-header="default" data-vinclub data-background={background}
      className={cn('vsp-header', className)} {...props}>
      {statusChrome}
      <div data-slot="header-row" className="vp-header-row">
        <button data-slot="header-navigation-button" type="button" className="vp-header-navigation-button"
          onClick={onBack} aria-label={backLabel}>
          {backIcon ?? <HugeiconsIcon icon={icon === 'back' ? ArrowLeft02Icon : Cancel01Icon} aria-hidden="true" />}
        </button>
        {title && <h1 data-slot="header-title-text" className="typo-title-m vp-header-title-text">{title}</h1>}
      </div>
      {children}
    </header>;
  }
  const isVP = variant === 'vp-header' || variant === 'only-title';
  const isLargeTitle = variant === 'large-title' || variant === 'large-title-28';
  const white = textTheme === 'white';
  const centered = !!title && !isLargeTitle;

  return (
    <div
      data-slot="header"
      data-host-typography={hostTypography || undefined}
      data-background={(background && !white) || undefined}
      data-white={white || undefined}
      data-wallet-control={centerControl ? true : undefined}
      data-variant={variant}
      className={cn(
        'vsp-header',
        className
      )}
      {...props}
    >
      {showStatusBar && <StatusBar variant={isVP ? 'vp' : 'default'} white={white} />}

      {showNavigationBar && (
        <div
          data-slot="header-row"
          data-centered={centered ? '' : undefined}
          className="vp-header-row"
          data-screen-leading={isVP || !leading || undefined}
        >
          {leading && variant !== 'only-title' ? (
            <div
              data-slot="header-leading"
              className="vp-header-leading"
            >
              {leading}
            </div>
          ) : (
            centered && <div aria-hidden />
          )}

          {centerControl && <div data-slot="header-center-control">{centerControl}</div>}
          {title && !isLargeTitle && (
            <div
              data-slot="header-title"
              className="vp-header-title"
            >
              <p data-slot="header-title-text" className="typo-title-m vp-header-title-text">{title}</p>
            </div>
          )}

          {isLargeTitle && <div className="flex-1" />}

          {trailing ? (
            <div
              data-slot="header-trailing"
              className="vp-header-trailing"
            >
              {trailing}
            </div>
          ) : (
            centered && <div aria-hidden />
          )}
        </div>
      )}

      {isLargeTitle && (largeTitle || description) && (
        <div
          data-slot="header-large-title"
          className="vp-header-large-title"
        >
          {largeTitle && (
            <h1
              data-slot="header-heading"
              className={
                variant === 'large-title-28'
                  ? 'typo-title-xl'
                  : 'typo-title-l'
              }
            >
              {largeTitle}
            </h1>
          )}
          {description && (
            <p data-slot="header-description" className="typo-body-m">
              {description}
            </p>
          )}
        </div>
      )}

      {showSearch && (
        <SearchBar
          {...searchProps}
          wrapperClassName={cn('vp-header-search-screen', searchProps?.wrapperClassName)}
        />
      )}

      {tabs && tabs.length > 0 && <TabBar tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />}
    </div>
  );
}

Header.displayName = 'VSP_Header';

export { Header, SearchBar, TabBar };
