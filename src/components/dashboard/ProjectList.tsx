'use client';

import type { FigmaProject, FigmaFile } from '@/types/figma';
import { FileCard } from './FileCard';
import { useState } from 'react';

interface ProjectListProps {
  projects: FigmaProject[];
  onFileSelect?: (file: FigmaFile) => void;
}

export function ProjectList({ projects, onFileSelect }: ProjectListProps) {
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(
    new Set(projects.map((p) => p.id))
  );

  const toggleProject = (projectId: string) => {
    setExpandedProjects((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  };

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <svg
          className="mb-4 h-16 w-16"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
          />
        </svg>
        <p>尚無專案</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {projects.map((project) => (
        <div key={project.id} className="rounded-lg border border-gray-200 bg-white">
          <button
            className="flex w-full items-center justify-between p-4 text-left hover:bg-gray-50"
            onClick={() => toggleProject(project.id)}
          >
            <h2 className="text-lg font-semibold text-gray-900">{project.name}</h2>
            <svg
              className={`h-5 w-5 text-gray-500 transition-transform ${
                expandedProjects.has(project.id) ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {expandedProjects.has(project.id) && (
            <div className="border-t border-gray-200 p-4">
              {project.files && project.files.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {project.files.map((file) => (
                    <FileCard key={file.key} file={file} onClick={onFileSelect} />
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-gray-500">此專案尚無檔案</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
