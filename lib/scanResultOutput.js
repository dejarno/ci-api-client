import chalk from 'chalk';
import { outputLog } from './output.js';
const TYPE_LABELS = {
    sast: 'SAST',
    sca: 'SCA',
    iac: 'IaC',
    secrets: 'Secrets',
    malware: 'Malware',
    license: 'License',
    code_quality: 'Code quality',
};
export const formatScanResultJson = (pollResult) => ({
    gate_passed: pollResult.gate_passed ?? false,
    issue_breakdown: pollResult.issue_breakdown ?? null,
    new_issues_found: pollResult.new_issues_found,
    new_sast_issues_found: pollResult.new_sast_issues_found,
    new_dependency_issues_found: pollResult.new_dependency_issues_found,
    new_iac_issues_found: pollResult.new_iac_issues_found,
    new_leaked_secret_issues_found: pollResult.new_leaked_secret_issues_found,
    open_issues_found: pollResult.open_issues_found,
    issues_outside_sla: pollResult.issues_outside_sla,
    diff_url: pollResult.diff_url ?? null,
});
export const outputIssueBreakdown = (breakdown) => {
    if (!breakdown) {
        return;
    }
    outputLog(chalk.gray(chalk.bold('Issue breakdown:')));
    outputLog(chalk.gray(['Type'.padEnd(12), 'Critical', 'High', 'Medium', 'Low'].join('  ')));
    Object.keys(TYPE_LABELS).forEach((type) => {
        const counts = breakdown[type];
        outputLog(chalk.gray([
            TYPE_LABELS[type].padEnd(12),
            String(counts.critical).padStart(8),
            String(counts.high).padStart(4),
            String(counts.medium).padStart(6),
            String(counts.low).padStart(3),
        ].join('  ')));
    });
};
