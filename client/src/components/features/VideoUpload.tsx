import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Play, X, VideoIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface VideoUploadProps {
  onVideoUpload?: (file: File) => void;
  onCancel?: () => void;
}

export default function VideoUpload({ onVideoUpload, onCancel }: VideoUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [orientationError, setOrientationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      // Reset previous errors
      setOrientationError(null);

      const url = URL.createObjectURL(file);

      // Load metadata to validate orientation (portrait expected for reels)
      const videoEl = document.createElement('video');
      videoEl.preload = 'metadata';
      videoEl.src = url;
      videoEl.onloadedmetadata = () => {
        const vw = videoEl.videoWidth || 0;
        const vh = videoEl.videoHeight || 0;
        // Release temporary video src
        URL.revokeObjectURL(videoEl.src);

        if (vh > vw) {
          // Portrait / vertical video — accept
          setSelectedFile(file);
          setPreviewUrl(url);
          console.log('Video file selected:', file.name, vw, 'x', vh);
        } else {
          // Not vertical — show error and don't set as selected
          setSelectedFile(null);
          setPreviewUrl(null);
          setOrientationError('Please upload a vertical (portrait) video. Reels are typically 9:16.');
          console.log('Rejected non-vertical video:', file.name, vw, 'x', vh);
          // clear file input so user can re-select
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      videoEl.onerror = () => {
        URL.revokeObjectURL(videoEl.src);
        setOrientationError('Could not read the video file. Please try another file.');
        setSelectedFile(null);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      };
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    console.log('Video uploaded successfully');
    onVideoUpload?.(selectedFile);
    setIsUploading(false);
    setUploadProgress(0);
    handleCancel();
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setIsUploading(false);
    setUploadProgress(0);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onCancel?.();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="p-6" data-testid="card-video-upload">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold" data-testid="text-upload-title">
            Record Today's Study Log
          </h3>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleCancel}
            data-testid="button-cancel-upload"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {!selectedFile ? (
          <div 
            className="border-2 border-dashed border-border rounded-lg p-8 text-center hover-elevate cursor-pointer transition-colors"
            onClick={() => fileInputRef.current?.click()}
            data-testid="dropzone-video"
          >
            <VideoIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h4 className="text-lg font-medium mb-2">Upload Study Video</h4>
            <p className="text-muted-foreground mb-4">
              Record a quick video of your study session or progress
            </p>
            <Button variant="outline" data-testid="button-select-video">
              <Upload className="w-4 h-4 mr-2" />
              Select Video File
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              Max 50MB • MP4, MOV, AVI supported
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Video preview (reels / vertical 9:16) */}
            <div className="relative bg-black rounded-lg overflow-hidden">
              <div style={{ aspectRatio: '9/16' }} className="w-full">
                <video 
                  src={previewUrl || undefined}
                  className="w-full h-full object-cover"
                  controls
                  playsInline
                  data-testid="video-preview"
                />
              </div>
              <div className="absolute top-2 right-2">
                <Badge variant="secondary" data-testid="badge-file-size">
                  {formatFileSize(selectedFile.size)}
                </Badge>
              </div>
            </div>

            {/* File info */}
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Play className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-sm" data-testid="text-filename">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Duration: Auto-detected
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleCancel}
                data-testid="button-remove-video"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Upload progress */}
            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} data-testid="progress-upload" />
              </div>
            )}

            {/* Orientation error */}
            {orientationError && (
              <div className="text-sm text-red-500">
                {orientationError}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2">
              <Button 
                onClick={handleUpload} 
                disabled={isUploading || !!orientationError}
                className="flex-1"
                data-testid="button-upload-video"
              >
                {isUploading ? 'Uploading...' : 'Upload & Log Study Session'}
              </Button>
              <Button 
                variant="outline" 
                onClick={handleCancel}
                disabled={isUploading}
                data-testid="button-cancel-video"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          className="hidden"
          data-testid="input-video-file"
        />
      </div>
    </Card>
  );
}