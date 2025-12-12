import type {
  FigmaUser,
  FigmaFile,
  FigmaProject,
  FigmaTeam,
  FigmaComponent,
  FigmaStyle,
  FigmaFileVersion,
  FigmaComment,
} from '@/types/figma';

const FIGMA_API_BASE = 'https://api.figma.com/v1';

class FigmaClient {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  private async fetch<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${FIGMA_API_BASE}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Figma API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Get current user info
  async getMe(): Promise<FigmaUser> {
    return this.fetch<FigmaUser>('/me');
  }

  // Get team projects
  async getTeamProjects(teamId: string): Promise<{ projects: FigmaProject[] }> {
    return this.fetch(`/teams/${teamId}/projects`);
  }

  // Get project files
  async getProjectFiles(projectId: string): Promise<{ files: FigmaFile[] }> {
    return this.fetch(`/projects/${projectId}/files`);
  }

  // Get file details
  async getFile(fileKey: string): Promise<Record<string, unknown>> {
    return this.fetch(`/files/${fileKey}`);
  }

  // Get file components
  async getFileComponents(fileKey: string): Promise<{ meta: { components: FigmaComponent[] } }> {
    return this.fetch(`/files/${fileKey}/components`);
  }

  // Get file styles
  async getFileStyles(fileKey: string): Promise<{ meta: { styles: FigmaStyle[] } }> {
    return this.fetch(`/files/${fileKey}/styles`);
  }

  // Get file versions
  async getFileVersions(fileKey: string): Promise<{ versions: FigmaFileVersion[] }> {
    return this.fetch(`/files/${fileKey}/versions`);
  }

  // Get file comments
  async getFileComments(fileKey: string): Promise<{ comments: FigmaComment[] }> {
    return this.fetch(`/files/${fileKey}/comments`);
  }

  // Get image URLs for nodes
  async getImages(
    fileKey: string,
    nodeIds: string[],
    options?: { format?: 'jpg' | 'png' | 'svg' | 'pdf'; scale?: number }
  ): Promise<{ images: Record<string, string> }> {
    const params = new URLSearchParams({
      ids: nodeIds.join(','),
      format: options?.format || 'png',
      scale: String(options?.scale || 1),
    });
    return this.fetch(`/images/${fileKey}?${params}`);
  }

  // Get user's teams
  async getTeams(): Promise<{ teams: FigmaTeam[] }> {
    // Note: The Figma API doesn't have a direct endpoint for user teams
    // You'll need to know the team ID beforehand or use OAuth scopes
    return { teams: [] };
  }
}

// Create a singleton instance
let figmaClient: FigmaClient | null = null;

export function getFigmaClient(accessToken?: string): FigmaClient {
  const token = accessToken || process.env.FIGMA_ACCESS_TOKEN;

  if (!token) {
    throw new Error('Figma access token is required');
  }

  if (!figmaClient || accessToken) {
    figmaClient = new FigmaClient(token);
  }

  return figmaClient;
}

export { FigmaClient };
