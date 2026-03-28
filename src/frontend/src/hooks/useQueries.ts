import { useMutation, useQuery } from "@tanstack/react-query";
import { EngagementType, Severity, VulnerabilityCategory } from "../backend";
import { useActor } from "./useActor";

export type View = "home" | "learning" | "intelligence" | "admin";

export function useIntelligenceFeed(page: number, pageSize: number) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["intelligence", page, pageSize],
    queryFn: async () => {
      if (!actor) return { total: 0n, page: 0n, pageSize: 0n, items: [] };
      return actor.getIntelligenceFeed(BigInt(page), BigInt(pageSize));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIntelligenceBySeverity(
  severity: Severity | null,
  page: number,
  pageSize: number,
) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["intelligence-severity", severity, page, pageSize],
    queryFn: async () => {
      if (!actor) return { total: 0n, page: 0n, pageSize: 0n, items: [] };
      return actor.getIntelligenceBySeverity(
        severity!,
        BigInt(page),
        BigInt(pageSize),
      );
    },
    enabled: !!actor && !isFetching && severity !== null,
  });
}

export function useLearningByCategory(
  category: VulnerabilityCategory,
  page: number,
  pageSize: number,
) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["learning", category, page, pageSize],
    queryFn: async () => {
      if (!actor) return { total: 0n, page: 0n, pageSize: 0n, items: [] };
      return actor.getLearningByCategory(
        category,
        BigInt(page),
        BigInt(pageSize),
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      company: string;
      engagementType: EngagementType;
      message: string;
    }) => {
      if (!actor) throw new Error("No actor available");
      return actor.submitContactForm(
        data.name,
        data.email,
        data.company,
        data.engagementType,
        Severity.medium as any,
        data.message,
      );
    },
  });
}

export function useContactSubmissions() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["submissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getContactSubmissions();
    },
    enabled: !!actor && !isFetching,
  });
}

export { EngagementType, Severity, VulnerabilityCategory };
