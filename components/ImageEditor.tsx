
import React from 'react';
import { UploaderIcon, SparklesIcon } from './Icons';
import { Spinner } from './Spinner';

interface ImageEditorProps {
  originalImageUrl: string | null;
  editedImageUrl: string | null;
  editPrompt: string;
  setEditPrompt: (prompt: string) => void;
  isEditing: boolean;
  editError: string | null;
  handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleEditImage: () => void;
}

export const ImageEditor: React.FC<ImageEditorProps> = ({
  originalImageUrl,
  editedImageUrl,
  editPrompt,
  setEditPrompt,
  isEditing,
  editError,
  handleImageUpload,
  handleEditImage,
}) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 shadow-lg flex flex-col gap-6 h-full">
      <h2 className="text-2xl font-bold text-gray-100">Image Editor</h2>
      
      <div className="flex-grow">
        <label htmlFor="image-upload" className="cursor-pointer block">
          <div className="w-full h-48 border-2 border-dashed border-gray-600 rounded-lg flex flex-col justify-center items-center text-gray-400 hover:bg-gray-700/50 hover:border-gray-500 transition-colors">
            {originalImageUrl ? (
                <img src={originalImageUrl} alt="Original preview" className="max-h-full max-w-full object-contain rounded-md" />
            ) : (
                <>
                    <UploaderIcon className="w-8 h-8 mb-2" />
                    <span>Click to upload an image</span>
                    <span className="text-sm text-gray-500">PNG, JPG, WEBP</span>
                </>
            )}
          </div>
        </label>
        <input id="image-upload" type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="edit-prompt" className="font-medium text-gray-300">Edit Prompt</label>
        <textarea
          id="edit-prompt"
          rows={2}
          className="w-full bg-gray-900/70 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          placeholder="e.g., Add a retro filter, remove the background..."
          value={editPrompt}
          onChange={(e) => setEditPrompt(e.target.value)}
        />
      </div>

      <button
        onClick={handleEditImage}
        disabled={isEditing || !originalImageUrl}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        {isEditing ? <Spinner /> : <SparklesIcon />}
        <span>{isEditing ? 'Editing...' : 'Apply Edit'}</span>
      </button>

      {editError && <div className="text-red-400 bg-red-900/30 p-3 rounded-md text-sm">{editError}</div>}

      {(isEditing || editedImageUrl) && (
        <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Result</h3>
            <div className="w-full aspect-square border-2 border-gray-700 rounded-lg flex justify-center items-center bg-gray-900/50">
                {isEditing ? (
                    <div className="flex flex-col items-center text-gray-400">
                        <Spinner />
                        <span className="mt-2">Applying AI magic...</span>
                    </div>
                ) : (
                    editedImageUrl && <img src={editedImageUrl} alt="Edited result" className="max-h-full max-w-full object-contain rounded-md" />
                )}
            </div>
        </div>
      )}
    </div>
  );
};
