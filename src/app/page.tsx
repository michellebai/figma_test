'use client';

import { useEffect, useState } from 'react';
import { UserProfile, ProjectList } from '@/components/dashboard';
import type { FigmaUser, FigmaProject, FigmaFile } from '@/types/figma';

export default function Home() {
  const [user, setUser] = useState<FigmaUser | null>(null);
  const [projects, setProjects] = useState<FigmaProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        // Fetch user data
        const userRes = await fetch('/api/figma/me');
        if (userRes.ok) {
          const userData = await userRes.json();
          setUser(userData);
        }

        // Fetch projects
        const projectsRes = await fetch('/api/figma/projects');
        if (projectsRes.ok) {
          const projectsData = await projectsRes.json();
          setProjects(projectsData.projects || []);
        }
      } catch (err) {
        setError('無法載入 Figma 資料。請確認已設定 API Token。');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleFileSelect = (file: FigmaFile) => {
    // Open file in Figma
    window.open(`https://www.figma.com/file/${file.key}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <svg
              className="h-8 w-8 text-purple-600"
              viewBox="0 0 38 57"
              fill="currentColor"
            >
              <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
              <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
              <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
              <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
              <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
            </svg>
            <h1 className="text-xl font-bold text-gray-900">Figma Dashboard</h1>
          </div>
          {user && <UserProfile user={user} />}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-600 border-t-transparent"></div>
            <span className="ml-3 text-gray-600">載入中...</span>
          </div>
        ) : error ? (
          <div className="rounded-lg bg-red-50 p-6 text-center">
            <svg
              className="mx-auto mb-4 h-12 w-12 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <p className="text-red-800">{error}</p>
            <div className="mt-4 text-sm text-red-600">
              <p>請確認以下設定：</p>
              <ol className="mt-2 list-inside list-decimal text-left">
                <li>在專案根目錄建立 <code className="rounded bg-red-100 px-1">.env.local</code> 檔案</li>
                <li>設定 <code className="rounded bg-red-100 px-1">FIGMA_ACCESS_TOKEN</code></li>
                <li>設定 <code className="rounded bg-red-100 px-1">FIGMA_TEAM_ID</code></li>
              </ol>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">專案列表</h2>
              <p className="mt-1 text-gray-600">
                瀏覽您的 Figma 專案和檔案
              </p>
            </div>
            <ProjectList projects={projects} onFileSelect={handleFileSelect} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          Figma Dashboard - Built with Next.js
        </div>
      </footer>
    </div>
  );
}
