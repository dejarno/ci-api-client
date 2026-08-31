import { TIssueBreakdown } from './aikidoApi.js';
type TScanResultForOutput = {
    gate_passed?: boolean;
    issue_breakdown?: TIssueBreakdown;
    new_issues_found?: number;
    new_dependency_issues_found?: number;
    new_sast_issues_found?: number;
    new_iac_issues_found?: number;
    new_leaked_secret_issues_found?: number;
    open_issues_found?: number;
    issues_outside_sla?: number;
    diff_url?: string;
};
export declare const formatScanResultJson: (pollResult: TScanResultForOutput) => {
    gate_passed: boolean;
    issue_breakdown: TIssueBreakdown | null;
    new_issues_found: number | undefined;
    new_sast_issues_found: number | undefined;
    new_dependency_issues_found: number | undefined;
    new_iac_issues_found: number | undefined;
    new_leaked_secret_issues_found: number | undefined;
    open_issues_found: number | undefined;
    issues_outside_sla: number | undefined;
    diff_url: string | null;
};
export declare const outputIssueBreakdown: (breakdown?: TIssueBreakdown) => void;
export {};
