export type ADRStatus = 'ACCEPTED' | 'SUPERSEDED' | 'PROPOSED' | 'DEPRECATED';

export interface BlogFrontmatter {
  readonly title: string;
  readonly number: string;
  readonly status: ADRStatus;
  readonly date: string;
  readonly deciders: string;
  readonly context: string;
  readonly decision: string;
  readonly tradeoffAccepted: string;
}

export interface ADRPreview {
  readonly slug: string;
  readonly number: string;
  readonly title: string;
  readonly status: ADRStatus;
  readonly decision: string;
  readonly tradeoffAccepted: string;
  readonly readingTimeMinutes: number;
  readonly date: string;
}
