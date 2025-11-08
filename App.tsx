
import React, { useState, useCallback } from 'react';
import { editImage, generateThumbnail } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import { Header } from './components/Header';
import { ImageEditor } from './components/ImageEditor';
import { ThumbnailGenerator } from './components/ThumbnailGenerator';

const App: React.FC = () => {
  // State for Image Editor
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState<string>('Make the image black and white.');
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editError, setEditError] = useState<string | null>(null);

  // State for Thumbnail Generator
  const [thumbnailPrompt, setThumbnailPrompt] = useState<string>('A photorealistic image of a futuristic city skyline at sunset.');
  const [thumbnailImageUrl, setThumbnailImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [thumbnailError, setThumbnailError] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setOriginalImageFile(file);
      setEditedImageUrl(null);
      setEditError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditImage = useCallback(async () => {
    if (!originalImageFile || !editPrompt) {
      setEditError('Please upload an image and provide an edit prompt.');
      return;
    }

    setIsEditing(true);
    setEditedImageUrl(null);
    setEditError(null);

    try {
      const { base64, mimeType } = await fileToBase64(originalImageFile);
      const resultBase64 = await editImage(base64, mimeType, editPrompt);
      setEditedImageUrl(`data:${mimeType};base64,${resultBase64}`);
    } catch (error) {
      console.error('Error editing image:', error);
      setEditError(error instanceof Error ? error.message : 'An unknown error occurred.');
    } finally {
      setIsEditing(false);
    }
  }, [originalImageFile, editPrompt]);

  const handleGenerateThumbnail = useCallback(async () => {
    if (!thumbnailPrompt) {
      setThumbnailError('Please provide a prompt for the thumbnail.');
      return;
    }
    setIsGenerating(true);
    setThumbnailImageUrl(null);
    setThumbnailError(null);

    try {
      const resultBase64 = await generateThumbnail(thumbnailPrompt);
      setThumbnailImageUrl(`data:image/jpeg;base64,${resultBase64}`);
    } catch (error) {
      console.error('Error generating thumbnail:', error);
      setThumbnailError(error instanceof Error ? error.message : 'An unknown error occurred.');
    } finally {
      setIsGenerating(false);
    }
  }, [thumbnailPrompt]);


  return (
    <div className="min-h-screen bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ImageEditor
            originalImageUrl={originalImageUrl}
            editedImageUrl={editedImageUrl}
            editPrompt={editPrompt}
            setEditPrompt={setEditPrompt}
            isEditing={isEditing}
            editError={editError}
            handleImageUpload={handleImageUpload}
            handleEditImage={handleEditImage}
          />
          <ThumbnailGenerator
            thumbnailImageUrl={thumbnailImageUrl}
            thumbnailPrompt={thumbnailPrompt}
            setThumbnailPrompt={setThumbnailPrompt}
            isGenerating={isGenerating}
            thumbnailError={thumbnailError}
            handleGenerateThumbnail={handleGenerateThumbnail}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
