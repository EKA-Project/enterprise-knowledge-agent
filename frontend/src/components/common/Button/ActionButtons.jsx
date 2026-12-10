import {
  Upload,
  UserPlus,
  Columns,
  Download,
  FileText,
  Send,
  RotateCw,
  Flame,
  UserX,
  Database,
  X,
  Archive,
  ArchiveRestore,
  Check,
  Plus,
  Save
} from "lucide-react";
import Button from "./Button";
import '../../../styles/Document.css';
import DiceIcon from "../../icons/DiceIcon";
import TrashLidIcon from "../../icons/TrashLidIcon";

/* ==========================================================================
   Micro-Animated Icons (Respond automatically to button hover)
   ========================================================================== */

// Micro-animation: Database stacks lift slightly on hover
const AnimatedDatabaseIcon = ({ size, className = "" }) => (
  <Database
    size={size}
    className={`transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-translate-y-0.5 ${className}`}
  />
);
// Download arrow dips downward into device tray
const DippingDownloadIcon = ({ size, className = "" }) => (
  <Download
    size={size}
    className={`transition-transform duration-200 ease-out group-hover:translate-y-0.5 ${className}`}
  />
);

// Paper airplane takes flight forward & upward
const FlyingSendIcon = ({ size, className = "" }) => (
  <Send
    size={size}
    className={`transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:-rotate-12 ${className}`}
  />
);

// Rewind icon spins counter-clockwise on hover
const RewindIcon = ({ size, className = "" }) => (
  <RotateCw
    size={size}
    className={`transition-transform duration-300 ease-out group-hover:-rotate-180 group-hover:scale-105 ${className}`}
  />
);


// Warning icon tilts and scales backward
const WarningUserXIcon = ({ size, className = "" }) => (
  <UserX
    size={size}
    className={`transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-12 ${className}`}
  />
);

// Dismiss / Cancel 'X' spins 90 degrees

// Bolder, punchy cross with smooth spring rotation
const SpinXIcon = ({ size, className = "" }) => (
  <X
    size={size}
    strokeWidth={2.6}
    className={`transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-90 group-hover:scale-110 ${className}`}
  />
);
// Micro-animation: Check pops and springs on hover
const PopCheckIcon = ({ size, className = "" }) => (
  <Check
    size={size}
    strokeWidth={2.5}
    className={`transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-120 group-hover:rotate-6 ${className}`}
  />
);
// Save disk lifts and springs on hover
const AnimatedSaveIcon = ({ size, className = "" }) => (
  <Save
    size={size}
    strokeWidth={2.2}
    className={`transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-115 group-hover:-translate-y-0.5 ${className}`}
  />
);

// Micro-animation: Plus springs and scales up on hover
const ScalePlusIcon = ({ size, className = "" }) => (
  <Plus
    size={size}
    strokeWidth={2.5}
    className={`transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 ${className}`}
  />
);
/* ==========================================================================
   SECTION 1: Core Primary Actions (Most Frequently Used Across App)
   ========================================================================== */

/**
 * Primary Ingest Action (Solid Green Pill)
 * Where to use:
 *   - Documents Header (pages/DocumentsPage.jsx)
 *   - Manager Dashboard Header (components/dashboard/manager/ManagerOverview.jsx)
 *   - Global Action Bar
 */
export function IngestDocumentButton(props) {
  return (
    <Button
      variant="solid"
      icon={Upload}
      iconChip
      title="Ingest a new document into EKA knowledge base"
      {...props}
    >
      Ingest Document
    </Button>
  );
}

/**
 * Add Team Member Action (Light Pill)
 * Where to use:
 *   - Organization / Team Roster (components/dashboard/manager/ManagerTeamRoster.jsx)
 *   - User Directory Table Header (components/organization/UserDirectoryTable.jsx)
 */
export function AddMemberButton(props) {
  return (
    <Button
      icon={UserPlus}
      iconChip
      title="Add department team member"
      {...props}
    >
      Add Member
    </Button>
  );
}

/**
 * Compare & Redline Companion Pill (Light Pill)
 * Where to use:
 *   - Documents Header right next to Ingest button (pages/DocumentsPage.jsx)
 *   - Document Summary Header (pages/DocumentSummaryPage.jsx)
 */
export function CompareRedlineButton(props) {
  return (
    <Button
      icon={Columns}
      iconChip
      title="Compare two documents and highlight redline diffs"
      {...props}
    >
      Compare &amp; Redline
    </Button>
  );
}

/**
 * Ingestion Repository Link Button (Light Pill)
 * Where to use:
 *   - Employee & Manager Overview cards to quickly jump to repository
 */
export function IngestionLibraryButton(props) {
  return (
    <Button
      icon={FileText}
      iconChip
      title="Open the ingestion repository"
      {...props}
    >
      Ingestion Library →
    </Button>
  );
}

/* ==========================================================================
   SECTION 2: Storage & Retention Actions
   ========================================================================== */
/**
 * Master Export Action Button (Light Pill with Dark Chip Inversion on Hover)
 * Dynamically accepts label text, title, and toast message.
 *
 * Usage:
 *   <ExportAuditButton onClick={handleExport} toast="Report exported">
 *     Export Report
 *   </ExportAuditButton>
 *
 * Where to use:
 *   - Storage Overview Header (components/documents/admin/StorageIndicator.jsx)
 *   - Analytics header (components/analytics/)
 *   - Organization directory header
 */
export function ExportAuditButton({
  children = "Export Storage Audit",
  title = "Export storage audit report (CSV)",
  toast = null,
  onToast,
  onClick,
  ...props
}) {
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (toast && onToast) onToast(toast);
  };

  return (
    <Button
      variant="darkHover"
      icon={DippingDownloadIcon}
      iconChip
      title={title}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Button>
  );
}
/**
 * Restore Document (Emerald Green Hover with 360° Rewind Spin)
 * Where to use:
 *   - Recycle Bin Table Rows (pages/Storage.jsx)
 *   - Archived Document Details / Summary Sidebar (components/documents/summary/SummarySidebar.jsx)
 */
export function RestoreButton(props) {
  return (
    <Button
      variant="light"
      icon={RewindIcon}
      title="Restore back to active library"
      className="text-(--text-secondary) hover:border-emerald-700/50 hover:bg-emerald-700/10 hover:text-emerald-700 hover:shadow-[0_2px_8px_rgba(4,120,87,0.14)]"
      {...props}
    >
      Restore
    </Button>
  );
}

/**
 * Permanent Purge Action (Danger Soft with Flame Icon)
 * Where to use:
 *   - Recycle Bin row actions for permanent deletion
 *   - Storage Cleanup Tab actions
 */
export function PurgeButton(props) {
  return (
    <Button
      variant="dangerSoft"
      icon={Flame}
      iconChip
      title="Permanently purge from cluster"
      {...props}
    >
      Purge
    </Button>
  );
}

/* ==========================================================================
   SECTION 3: Reusable Animated Delete Actions (Spring Lifting Trash Lid)
   ========================================================================== */

/**
 * Master Delete / Trash Action Button
 * Dynamically accepts label text, title, and toast message.
 *
 * Usage:
 *   <DeleteActionButton onClick={handleDelete} toast="Thread deleted">
 *     Delete Thread
 *   </DeleteActionButton>
 */
export function DeleteActionButton({
  children = "Delete",
  title = "Delete item",
  toast = null,
  onToast,
  onClick,
  ...props
}) {
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (toast && onToast) onToast(toast);
  };

  return (
    <Button
      variant="dangerSoft"
      icon={TrashLidIcon}
      iconChip
      title={title}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Button>
  );
}

/**
 * Empty Recycle Bin Action
 * Where to use: Recycle Bin Tab Header toolbar
 */
export const EmptyRecycleBinButton = (props) => (
  <DeleteActionButton
    title="Permanently delete all files from Recycle Bin"
    toast="Recycle Bin emptied successfully"
    {...props}
  >
    Empty Recycle Bin
  </DeleteActionButton>
);

/**
 * Delete Active Chat History Action
 * Where to use: Chat Sidebar & Chat History page toolbar
 */
export const DeleteActiveHistoryButton = (props) => (
  <DeleteActionButton
    title="Delete all active chat history"
    toast="Active chat history deleted"
    {...props}
  >
    Delete Active History
  </DeleteActionButton>
);

/* ==========================================================================
   SECTION 4: Modals, Form Submissions & Appearance
   ========================================================================== */

/**
 * Send Invitation Action (Solid Pill with Flying Paper Airplane)
 * Where to use: Inside InviteMemberModal.jsx and UserInviteModal.jsx
 */
export function SendInvitationButton(props) {
  return (
    <Button
      variant="solid"
      icon={FlyingSendIcon}
      title="Send the invitation email"
      {...props}
    >
      Send Invitation
    </Button>
  );
}

/**
 * Cancel / Dismiss Action (Soft Pill with 90° Spinning X)
 * Where to use: Footer of all confirmation modals and drawer sheets
 */
export function CancelButton(props) {
  return (
    <Button variant="soft" icon={SpinXIcon} title="Cancel" {...props}>
      Cancel
    </Button>
  );
}

/**
 * Remove Member Action (Danger Soft with Tilting User Warning Icon)
 * Where to use: RemoveMemberModal.jsx and User Management action menus
 */
export function RemoveFromTeamButton(props) {
  return (
    <Button
      variant="danger"
      icon={WarningUserXIcon}
      iconChip
      title="Remove this member from the team"
      {...props}
    >
      Remove from Team
    </Button>
  );
}


/**
 * Animated trash can (lid lifts from its left hinge, icon tilts).
 * size?: number (px, default 24)
 * spark?: boolean (fixed "+" beside the icon, does NOT move with the lid)
 * open?: boolean (force the lid open, e.g. right after a delete)
 * Hover: put the class "bin-group" on any parent (the card, button or circle)
 * and the lid lifts while that parent is hovered.
 */
export default function AnimatedBin({ size = 24, spark = false, open = false, className = '' }) {
  return (
    <span
      className={`relative inline-flex shrink-0 ${open ? 'bin-open' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        className="bin-svg overflow-visible"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="bin-lid">
          <path d="M3 6h18" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </g>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6M14 11v6" />
      </svg>

      {spark && (
        <svg
          className="absolute"
          style={{ left: size * 0.75, top: -size * 0.125, width: size / 4, height: size / 4 }}
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M6.5 1.5v4M4.5 3.5h4" />
          <circle cx="3" cy="5.5" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      )}
    </span>
  );
}
/**
 * Randomize Atmosphere Action (Surface Pill with Rolling Dice)
 * Where to use: Appearance Studio & Topbar Theme Randomizer
 */
export function SurpriseMeButton({ isSurprising = false, rollCount = 0, ...props }) {
  return (
    <Button
      variant="surface"
      size="md"
      title="Pick a random editorial atmosphere"
      {...props}
    >
      <DiceIcon key={rollCount} rolling={isSurprising} />
      Surprise Me
    </Button>
  );
}

/**
 * Start Vector Ingestion Action (Solid Primary Pill)
 * Where to use:
 *   - Ingestion / Document Upload Modal submit CTA (components/modals/UploadDocumentModal.jsx)
 *   - Pipeline Re-index trigger
 */
export function StartVectorIngestionButton({
  children = "Start Vector Ingestion",
  icon = AnimatedDatabaseIcon,
  ...props
}) {
  return (
    <Button
      variant="solid"
      icon={icon}
      iconChip
      title="Start vectorizing and embedding document into semantic store"
      {...props}
    >
      {children}
    </Button>
  );
}
/**
 * Done Action (Light Pill with Animated Checkmark)
 * Where to use: Read-only modals (Employee View, Document Preview, Activity Logs)
 */
export function DoneButton(props) {
  return (
    <Button
      variant="light"
      icon={PopCheckIcon}
      title="Finish viewing"
      {...props}
    >
      Done
    </Button>
  );
}

/**
 * Universal Save / Confirm Action Button (Solid Primary Pill)
 * 
 * Usage:
 *   <SaveButton />                         // Default: "Save"
 *   <SaveButton>Add Term</SaveButton>       // Custom: "Add Term" (for Glossary)
 *   <SaveButton>Save Changes</SaveButton>   // Custom: "Save Changes" (for Edit forms)
 */
export function SaveButton({ children = "Save", title, ...props }) {
  return (
    <Button
      variant="solid"
      icon={AnimatedSaveIcon}
      iconChip
      title={title ?? children}
      {...props}
    >
      {children}
    </Button>
  );
}

/**
 * Universal Add / Create Action Button (Solid Primary Pill)
 * Single unified button for all '+' creation actions across the app.
 * 
 * Usage:
 *   <AddItemButton>New Thread</AddItemButton>        // Chat (replaces NewThreadButton)
 *   <AddItemButton>Add Term</AddItemButton>          // Glossary
 *   <AddItemButton>Create Department</AddItemButton> // User Management
 *   <AddItemButton>Add Category</AddItemButton>      // Knowledge Base
 *   <AddItemButton />                                // Default: "Add Item"
 */
export function AddItemButton({
  children = "Add Item",
  title,
  variant = "solid",
  ...props
}) {
  return (
    <Button
      variant={variant}
      icon={ScalePlusIcon}
      iconChip
      title={title ?? children}
      {...props}
    >
      {children}
    </Button>
  );
}

// Action buttons (spec: .doc-summary-action-btn)
const sideBtnBase =
  'group inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-(--radius-pill) border-[1.5px] px-3 py-1.5 text-[11px] font-semibold active:translate-y-0';

const sideIcon =
  'transition-transform duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]';
const archiveBtn =
  `${sideBtnBase} border-[rgba(217,119,6,0.32)] bg-[var(--bg-surface-elevated,var(--bg-surface))] text-(--text-secondary) [transition:all_0.28s_cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[2.5px] hover:scale-[1.02] hover:border-[#d97706] hover:bg-[linear-gradient(135deg,rgba(254,243,199,0.95),rgba(253,230,138,0.7))] hover:text-[#92400e] hover:shadow-[0_6px_18px_rgba(217,119,6,0.22),0_0_0_2px_rgba(245,158,11,0.16)] active:scale-[0.96] active:shadow-[0_2px_6px_rgba(217,119,6,0.12)]`;

const unarchiveBtn =
  `${sideBtnBase} border-[#10b981] bg-[#f0fdf4] text-[#047857] [transition:all_0.28s_cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[2.5px] hover:scale-[1.02] hover:border-[#059669] hover:bg-[linear-gradient(135deg,#10b981_0%,#059669_100%)] hover:text-white hover:shadow-[0_6px_18px_rgba(16,185,129,0.28),0_0_0_2px_rgba(16,185,129,0.2)] active:scale-[0.96]`;

export function ArchiveButton({ archived, onClick }) {
  const Icon = archived ? ArchiveRestore : Archive;
  const rotation = archived
    ? 'group-hover:rotate-[8deg]'
    : 'group-hover:-rotate-[8deg]';

  return (
    <button
      type="button"
      onClick={onClick}
      className={archived ? unarchiveBtn : archiveBtn}
    >
      <Icon
        size={12}
        className={`${sideIcon} group-hover:-translate-y-0.5 ${rotation} group-hover:scale-[1.22]`}
      />
      {archived ? 'Unarchive' : 'Archive'}
    </button>
  );
}