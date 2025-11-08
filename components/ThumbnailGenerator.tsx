
import React from 'react';
import { SparklesIcon } from './Icons';
import { Spinner } from './Spinner';

interface ThumbnailGeneratorProps {
  thumbnailImageUrl: string | null;
  thumbnailPrompt: string;
  setThumbnailPrompt: (prompt: string) => void;
  isGenerating: boolean;
  thumbnailError: string | null;
  handleGenerateThumbnail: () => void;
}

export const ThumbnailGenerator: React.FC<ThumbnailGeneratorProps> = ({
  thumbnailImageUrl,
  thumbnailPrompt,
  setThumbnailPrompt,
  isGenerating,
  thumbnailError,
  handleGenerateThumbnail,
}) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 shadow-lg flex flex-col gap-6 h-full">
      <h2 className="text-2xl font-bold text-gray-100">Thumbnail Generator</h2>
      
      <div className="flex flex-col gap-2">
        <label htmlFor="thumbnail-prompt" className="font-medium text-gray-300">Thumbnail Prompt</label>
        <textarea
          id="thumbnail-prompt"
          rows={3}
          className="w-full bg-gray-900/70 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
          placeholder="A vibrant abstract painting of a jungle..."
          value={thumbnailPrompt}
          onChange={(e) => setThumbnailPrompt(e.target.value)}
        />
      </div>

       <button
        onClick={handleGenerateThumbnail}
        disabled={isGenerating || !thumbnailPrompt}
        className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-purple-700 disabled:bg-purple-900/50 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        {isGenerating ? <Spinner /> : <SparklesIcon />}
        <span>{isGenerating ? 'Generating...' : 'Generate Thumbnail'}</span>
      </button>

      {thumbnailError && <div className="text-red-400 bg-red-900/30 p-3 rounded-md text-sm">{thumbnailError}</div>}
      
      <div className="flex-grow mt-4">
        <h3 className="text-lg font-semibold text-gray-200 mb-2">Generated Thumbnail</h3>
        <div className="w-full aspect-square border-2 border-gray-700 rounded-lg flex justify-center items-center bg-gray-900/50">
          {isGenerating ? (
            <div className="flex flex-col items-center text-gray-400">
              <Spinner />
              <span className="mt-2">Creating your vision...</span>
            </div>
          ) : thumbnailImageUrl ? (
            <img src={thumbnailImageUrl} alt="Generated thumbnail" className="max-h-full max-w-full object-contain rounded-md" />
          ) : (
            <span className="text-gray-500">Your thumbnail will appear here</span>
          )}
        </div>
      </div>
    </div>
  );
};
