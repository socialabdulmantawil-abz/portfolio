export interface TimelineEntry {
  title: string;
  organization: string;
  organizationDetail?: string;
  location?: string;
  period: string;
  details?: readonly string[];
}
