import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PaginatedResult_1 {
    total: bigint;
    page: bigint;
    pageSize: bigint;
    items: Array<IntelligenceItem>;
}
export interface IntelligenceItem {
    id: bigint;
    title: string;
    source: string;
    date: string;
    tags: Array<string>;
    description: string;
    severity: Severity;
}
export interface PaginatedResult {
    total: bigint;
    page: bigint;
    pageSize: bigint;
    items: Array<LearningItem>;
}
export interface ContactSubmission {
    id: bigint;
    urgency: Urgency;
    name: string;
    engagementType: EngagementType;
    email: string;
    company: string;
    message: string;
}
export interface LearningItem {
    id: bigint;
    title: string;
    technicalDefinition: string;
    secureCodeExample: string;
    attackFlow: Array<string>;
    category: VulnerabilityCategory;
    vulnerableCodeExample: string;
}
export enum EngagementType {
    api = "api",
    web = "web",
    ai_llm = "ai_llm",
    redTeam = "redTeam",
    mobile = "mobile"
}
export enum Severity {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum VulnerabilityCategory {
    ai = "ai",
    jwt = "jwt",
    xss = "xss",
    cloud = "cloud",
    sqli = "sqli",
    ssrf = "ssrf"
}
export interface backendInterface {
    getContactSubmissions(): Promise<Array<ContactSubmission>>;
    getIntelligenceBySeverity(severity: Severity, page: bigint, pageSize: bigint): Promise<PaginatedResult_1>;
    getIntelligenceFeed(page: bigint, pageSize: bigint): Promise<PaginatedResult_1>;
    getLearningByCategory(category: VulnerabilityCategory, page: bigint, pageSize: bigint): Promise<PaginatedResult>;
    getLearningHub(page: bigint, pageSize: bigint): Promise<PaginatedResult>;
    submitContactForm(name: string, email: string, company: string, engagementType: EngagementType, urgency: Urgency, message: string): Promise<bigint>;
}
