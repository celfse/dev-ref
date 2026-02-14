export interface CodeBlock {
  label?: string;
  code: string;
}

export interface Section {
  title: string;
  description?: string;
  codes?: CodeBlock[];
  notes?: string[];
}

export interface ToolGuide {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
  officialUrl: string;
  sections: Section[];
}
