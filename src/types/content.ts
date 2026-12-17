export type ExpertiseIcon =
  | "layers"
  | "lifebuoy"
  | "headset"
  | "chart"
  | "book"
  | "megaphone"
  | "mail"
  | "calculator";

export type ImpactIcon = "calendar" | "shield" | "zap" | "workflow" | "clock";

export type ImpactMetric = {
  id: string;
  value: string;
  label: string;
  icon: ImpactIcon;
};

export type ProjectIcon =
  | "shield"
  | "zap"
  | "database"
  | "megaphone"
  | "landmark"
  | "users"
  | "layers";

export type ProjectHighlight = {
  value: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  points: string[];
  tags: string[];
  icon: ProjectIcon;
  highlights?: ProjectHighlight[];
};

export type ServiceIcon = "chart" | "settings" | "workflow" | "shield";

export type Service = {
  id: string;
  name: string;
  summary: string;
  price: string;
  icon: ServiceIcon;
  included: string[];
  deliverables: string[];
  note?: string;
};

export type Certification = {
  id: string;
  name: string;
  description: string;
  placeholder: boolean;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type ExpertiseArea = {
  id: string;
  title: string;
  description?: string;
  icon: ExpertiseIcon;
};

export type Principle = {
  id: string;
  label: string;
  description: string;
};

export type EngagementStep = {
  title: string;
  description: string;
};
