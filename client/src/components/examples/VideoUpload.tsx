import VideoUpload from '../VideoUpload';

export default function VideoUploadExample() {
  return (
    <VideoUpload 
      onVideoUpload={(file) => console.log('Video uploaded:', file.name)}
      onCancel={() => console.log('Upload cancelled')}
    />
  );
}