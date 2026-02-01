'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud, File, CheckCircle, XCircle, Copy, Check } from 'lucide-react'

interface TranscriptData {
  transcript: string;
  summary: string;
  actionItems: string[];
}

export default function FileUploadCard() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [transcriptData, setTranscriptData] = useState<TranscriptData | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
      uploadFile(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  })

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  async function uploadFile(file: File) {
    setStatus('uploading');
    setTranscriptData(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Upload failed');
      
      const data = await res.json();
      setStatus('success');
      setTranscriptData({
        transcript: data.transcript || '',
        summary: data.summary || '',
        actionItems: data.actionItems || [],
      });
    } catch (error) {
      console.error('Upload error:', error);
      setStatus('error');
    }
  }
// 1. Update the main container classes
return (
  <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
    <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-8 shadow-lg">
      {/* Upload Section - Centered at the top */}
      <div className="text-center mb-8">
        <div
          {...getRootProps()}
          className={`mx-auto max-w-2xl p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all
            ${isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
        >
          <input {...getInputProps()} />
          <UploadCloud className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Upload Audio File</h2>
          <p className="text-gray-500 mb-2">Drag and drop your file here, or click to browse</p>
          <p className="text-xs text-gray-400">Supports: MP3, WAV, M4A (max 5MB)</p>
        </div>
      </div>

      {/* File Info - If file is selected */}
      {file && (
        <div className="bg-gray-50 rounded-xl p-4 mb-8">
          <div className="flex items-center gap-4">
            <File className="h-10 w-10 text-indigo-500" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 truncate">{file.name}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                <span>•</span>
                <span className="flex items-center">
                  {status === 'uploading' && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  {status === 'uploading' ? 'Processing...' : 'Ready'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Items Section - Always visible if transcriptData exists */}
      {transcriptData && (
        <div className="space-y-8">
          {/* Transcript and Summary Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Transcript Section */}
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Transcript</h3>
              </div>
              <div className="p-6 bg-white">
                <p className="text-gray-700 whitespace-pre-line">{transcriptData.transcript}</p>
              </div>
            </div>

            {/* Summary Section */}
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Summary</h3>
              </div>
              <div className="p-6 bg-white">
                <p className="text-gray-700">{transcriptData.summary}</p>
              </div>
            </div>
          </div>

          {/* Action Items Grid */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Action Items</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {transcriptData.actionItems?.length > 0 ? (
                  transcriptData.actionItems.map((item, index) => (
                    <div key={index} className="flex items-start p-5 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-indigo-100 border-2 border-indigo-200 flex items-center justify-center mr-4">
                        <span className="text-indigo-600 font-medium">{index + 1}</span>
                      </div>
                      <p className="text-gray-800">{item}</p>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-8 text-gray-500">
                    <p>No action items found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);
  
}
