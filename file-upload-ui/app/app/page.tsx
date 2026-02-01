// app/app/page.tsx
'use client'

import FileUploadCard from '../components/FileUploadCard'

export default function AppPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Meeting Recording</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Upload your audio or video file and get a transcript with key points, decisions, and action items.
          </p>
        </div>
        <FileUploadCard />
      </div>
    </main>
  )
}