import { NextRequest, NextResponse } from 'next/server';
import { getFigmaClient } from '@/lib/figma';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const teamId = searchParams.get('teamId') || process.env.FIGMA_TEAM_ID;

  if (!teamId) {
    return NextResponse.json(
      { error: 'Team ID is required' },
      { status: 400 }
    );
  }

  try {
    const client = getFigmaClient();
    const { projects } = await client.getTeamProjects(teamId);

    // Fetch files for each project
    const projectsWithFiles = await Promise.all(
      projects.map(async (project) => {
        try {
          const { files } = await client.getProjectFiles(project.id);
          return { ...project, files };
        } catch {
          return { ...project, files: [] };
        }
      })
    );

    return NextResponse.json({ projects: projectsWithFiles });
  } catch (error) {
    console.error('Error fetching Figma projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}
