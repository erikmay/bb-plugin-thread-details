import { useEffect, useMemo, useState } from "react";
import {
  definePluginApp,
  experimental_useSidebarThreads,
  useEnvironmentProviders,
} from "@get-bb/plugin-sdk/app";
import type {
  ExperimentalThreadRowMetadataProps,
  PluginSidebarThread,
} from "@get-bb/plugin-sdk/app";
import { Icon } from "@/components/ui/icon";

interface RowLookups {
  projectNames: ReadonlyMap<string, string>;
  environmentProviderNames: ReadonlyMap<string, string>;
  now: number;
}

function useNow(intervalMs: number): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);
  return now;
}

function useRowLookups(): RowLookups {
  const { projects } = experimental_useSidebarThreads();
  const { providers } = useEnvironmentProviders();
  const now = useNow(60_000);
  return useMemo(
    () => ({
      projectNames: new Map(
        projects
          .filter((project) => !project.isPersonal)
          .map((project) => [project.id, project.name]),
      ),
      environmentProviderNames: new Map(
        providers.map((provider) => [provider.id, provider.displayName]),
      ),
      now,
    }),
    [projects, providers, now],
  );
}

function relativeTime(from: number, now: number): string {
  const minutes = Math.max(0, Math.floor((now - from) / 60_000));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo`;
  return `${Math.floor(days / 365)}y`;
}

/**
 * When the thread last started, finished or failed. `updatedAt` also moves
 * when the thread is opened, renamed, pinned or filed, so it would read "now"
 * for any thread you just looked at. A legacy row without it reports 0.
 */
function lastActivityAt(thread: PluginSidebarThread): number {
  return thread.experimental_statusChangedAt > 0
    ? thread.experimental_statusChangedAt
    : thread.updatedAt;
}

function environmentLabel(
  thread: PluginSidebarThread,
  providerNames: ReadonlyMap<string, string>,
): string | null {
  const environment = thread.environment;
  if (environment === null) return null;
  if (environment.branchName) return environment.branchName;
  if (environment.name) return environment.name;
  if (environment.providerId) {
    return providerNames.get(environment.providerId) ?? null;
  }
  return null;
}

function Segment({
  icon,
  label,
  title,
  shrink,
}: {
  icon: string;
  label: string;
  title: string;
  shrink: boolean;
}) {
  return (
    <span
      title={title}
      className={
        shrink
          ? "inline-flex min-w-0 shrink items-center gap-1"
          : "inline-flex min-w-0 max-w-[45%] shrink-0 items-center gap-1"
      }
    >
      <Icon name={icon} className="size-3 shrink-0 opacity-80" />
      <span className="truncate">{label}</span>
    </span>
  );
}

function ThreadDetails({
  thread,
  data,
}: ExperimentalThreadRowMetadataProps<RowLookups>) {
  const project = data.projectNames.get(thread.projectId) ?? null;
  const environment = environmentLabel(thread, data.environmentProviderNames);
  const machine = thread.host?.name ?? null;
  const usesBranch = Boolean(thread.environment?.branchName);
  const activityAt = lastActivityAt(thread);
  return (
    <span className="flex w-full min-w-0 items-center gap-2 text-[12px] leading-4 text-muted-foreground">
      {project === null ? null : (
        <Segment
          icon="Folder"
          label={project}
          title={`Project: ${project}`}
          shrink
        />
      )}
      {environment === null ? null : (
        <Segment
          icon={usesBranch ? "GitBranch" : "Layers"}
          label={environment}
          title={`Environment: ${environment}`}
          shrink
        />
      )}
      {machine === null ? null : (
        <Segment
          icon="Laptop"
          label={machine}
          title={`Machine: ${machine}`}
          shrink={false}
        />
      )}
      <span
        className="ml-auto shrink-0 tabular-nums"
        title={`Last activity: ${new Date(activityAt).toLocaleString()}`}
      >
        {relativeTime(activityAt, data.now)}
      </span>
    </span>
  );
}

export default definePluginApp((app) => {
  app.slots.experimental_threadRowMetadata<RowLookups>({
    id: "details",
    order: 0,
    useData: useRowLookups,
    component: ThreadDetails,
  });
});
