export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

export interface ProjectFrontmatter {
  readonly title: string;
  readonly systemDescriptor: string;
  readonly status: 'production' | 'archived' | 'experimental';
  readonly scale: string;
  readonly period: string;
  readonly role: string;
  readonly techStack: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly coreChallenge: string;
  readonly tradeoffs: readonly string[];
  readonly outcome: string;
}

export interface ProjectPreview {
  readonly slug: string;
  readonly title: string;
  readonly systemDescriptor: string;
  readonly coreChallenge: string;
  readonly tradeoffs: readonly string[];
  readonly outcome: string;
  readonly techStack: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly status: ProjectFrontmatter['status'];
}
