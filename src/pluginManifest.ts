/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the PWA Import / Export Hub Primitives Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pwa-import-export`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pwa-import-export',
  version: '0.1.0-alpha.1',
  moduleId: 'pwa-import-export',
  kind: 'panel',
  title: 'PWA Import / Export Hub Primitives Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/offline-pwa-engine"
]),
  sourceFileCount: 17,
  sourceFiles: Object.freeze([
  "src/components/hub/HubCalendarImportSection.tsx",
  "src/components/hub/HubExternalImportsSection.tsx",
  "src/components/hub/HubImportsHeader.tsx",
  "src/components/hub/PrintableReportsButton.tsx",
  "src/components/hub/RestoreResultCard.tsx",
  "src/components/hub/hubBackupActionTypes.ts",
  "src/components/hub/hubBackupExportSnapshot.ts",
  "src/components/hub/hubClasses.ts",
  "src/components/hub/hubDirectorySyncTypes.ts",
  "src/components/hub/hubImportActionsTypes.ts",
  "src/components/hub/hubImportsClasses.ts",
  "src/components/hub/hubImportsTypes.ts",
  "src/components/hub/useHubBackupActions.ts",
  "src/components/hub/useHubDirectorySync.ts",
  "src/components/hub/useHubImportActions.ts",
  "src/components/hub/useHubImportUnits.ts",
  "src/components/importExport/useImportExportHub.ts"
]),
});
