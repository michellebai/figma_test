// Figma API Types

export interface FigmaUser {
  id: string;
  handle: string;
  img_url: string;
  email?: string;
}

export interface FigmaFile {
  key: string;
  name: string;
  thumbnail_url: string;
  last_modified: string;
}

export interface FigmaProject {
  id: string;
  name: string;
  files?: FigmaFile[];
}

export interface FigmaTeam {
  id: string;
  name: string;
}

export interface FigmaComponent {
  key: string;
  name: string;
  description: string;
  thumbnail_url?: string;
  created_at: string;
  updated_at: string;
  containing_frame?: {
    name: string;
    nodeId: string;
    pageId: string;
    pageName: string;
  };
}

export interface FigmaStyle {
  key: string;
  name: string;
  description: string;
  style_type: 'FILL' | 'TEXT' | 'EFFECT' | 'GRID';
  thumbnail_url?: string;
}

export interface FigmaFileVersion {
  id: string;
  created_at: string;
  label: string | null;
  description: string | null;
  user: FigmaUser;
}

export interface FigmaComment {
  id: string;
  message: string;
  created_at: string;
  resolved_at: string | null;
  user: FigmaUser;
  order_id: string;
}

export interface FigmaApiResponse<T> {
  error?: boolean;
  status?: number;
  message?: string;
  data?: T;
}
