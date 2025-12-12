import { NextRequest, NextResponse } from 'next/server';
import { getFigmaClient } from '@/lib/figma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ fileKey: string }> }
) {
  const { fileKey } = await params;

  if (!fileKey) {
    return NextResponse.json(
      { error: 'File key is required' },
      { status: 400 }
    );
  }

  try {
    const client = getFigmaClient();
    const [file, components, styles, versions] = await Promise.all([
      client.getFile(fileKey),
      client.getFileComponents(fileKey).catch(() => ({ meta: { components: [] } })),
      client.getFileStyles(fileKey).catch(() => ({ meta: { styles: [] } })),
      client.getFileVersions(fileKey).catch(() => ({ versions: [] })),
    ]);

    return NextResponse.json({
      file,
      components: components.meta.components,
      styles: styles.meta.styles,
      versions: versions.versions,
    });
  } catch (error) {
    console.error('Error fetching Figma file:', error);
    return NextResponse.json(
      { error: 'Failed to fetch file data' },
      { status: 500 }
    );
  }
}
