import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Play,
  Heart,
  MessageSquare,
  Share,
  MoreVertical,
  Filter,
  Search
} from "lucide-react";

interface VideoFeedItem {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  challengeId?: string;
  challengeTitle?: string;
  videoUrl: string;
  thumbnail: string;
  title: string;
  description: string;
  duration: string;
  uploadedAt: string;
  likes: number;
  comments: number;
  views: number;
  isLiked: boolean;
  streakDay?: number;
  tags: string[];
}

interface VideoFeedProps {
  videos?: VideoFeedItem[];
  title?: string;
  showChallengeInfo?: boolean;
  onVideoPlay?: (videoId: string) => void;
  onLikeVideo?: (videoId: string) => void;
  onCommentVideo?: (videoId: string) => void;
  onShareVideo?: (videoId: string) => void;
  onUserClick?: (userId: string) => void;
  onChallengeClick?: (challengeId: string) => void;
}

export default function VideoFeed({
  videos = [],
  title = "Video Feed",
  showChallengeInfo = true,
  onVideoPlay,
  onLikeVideo,
  onCommentVideo,
  onShareVideo,
  onUserClick,
  onChallengeClick
}: VideoFeedProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState<string>("all");

  // Get unique tags from all videos
  const allTags = Array.from(new Set(videos.flatMap(video => video.tags)));
  const filterOptions = ["all", ...allTags];

  // Filter videos based on search and tag filter
  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterTag === "all" || video.tags.includes(filterTag);
    return matchesSearch && matchesFilter;
  });

  const handleVideoClick = (video: VideoFeedItem) => {
    onVideoPlay?.(video.id);
    console.log('Playing video:', video.title);
  };

  const handleLike = (videoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onLikeVideo?.(videoId);
    console.log('Liked video:', videoId);
  };

  const handleComment = (videoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onCommentVideo?.(videoId);
    console.log('Comment on video:', videoId);
  };

  const handleShare = (videoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onShareVideo?.(videoId);
    console.log('Share video:', videoId);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-4" data-testid="container-video-feed">
      {/* Header with search and filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Play className="w-5 h-5" />
              {title}
            </CardTitle>
            <Badge variant="secondary" data-testid="badge-video-count">
              {filteredVideos.length} videos
            </Badge>
          </div>
          
          {/* Search and filter controls */}
          <div className="flex gap-4 mt-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-testid="input-search-videos"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                className="px-3 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-testid="select-filter-tag"
              >
                {filterOptions.map(option => (
                  <option key={option} value={option}>
                    {option === "all" ? "All Tags" : option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Video feed */}
      {filteredVideos.length === 0 ? (
        <Card className="p-8 text-center" data-testid="card-no-videos">
          <Play className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium mb-2">No videos found</h3>
          <p className="text-muted-foreground">
            {searchQuery || filterTag !== "all" 
              ? "Try adjusting your search or filter criteria"
              : "No videos have been posted yet"
            }
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredVideos.map((video) => (
            <Card 
              key={video.id} 
              className="hover-elevate cursor-pointer transition-all duration-200"
              onClick={() => handleVideoClick(video)}
              data-testid={`card-video-${video.id}`}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Video thumbnail - reels (vertical 9:16) */}
                  <div className="relative w-36 bg-black rounded-lg overflow-hidden flex-shrink-0" style={{ aspectRatio: '9/16' }}>
                    {/* Video preview */}
                    <video
                      src={video.videoUrl}
                      className="w-full h-full object-cover"
                      muted
                      playsInline
                      loop
                      preload="metadata"
                    />

                    {/* Gradient and play overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>

                    {/* Duration badge */}
                    <Badge 
                      className="absolute bottom-2 right-2 text-xs"
                      variant="secondary"
                      data-testid={`badge-duration-${video.id}`}
                    >
                      {video.duration}
                    </Badge>

                    {/* Streak day badge */}
                    {video.streakDay && (
                      <Badge 
                        className="absolute top-2 right-2 text-xs bg-orange-500"
                        data-testid={`badge-streak-day-${video.id}`}
                      >
                        Day {video.streakDay}
                      </Badge>
                    )}
                  </div>

                  {/* Video info */}
                  <div className="flex-1 space-y-3">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg leading-tight" data-testid={`text-video-title-${video.id}`}>
                        {video.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-video-description-${video.id}`}>
                        {video.description}
                      </p>
                    </div>

                    {/* User info */}
                    <div className="flex items-center gap-2">
                      <Avatar 
                        className="w-6 h-6 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUserClick?.(video.userId);
                          console.log('User clicked:', video.userName);
                        }}
                      >
                        <AvatarFallback className="text-xs">
                          {video.userName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span 
                        className="text-sm font-medium cursor-pointer hover:text-primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUserClick?.(video.userId);
                        }}
                        data-testid={`text-user-name-${video.id}`}
                      >
                        {video.userName}
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(video.uploadedAt)}
                      </span>
                      {video.views > 0 && (
                        <>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">
                            {video.views} views
                          </span>
                        </>
                      )}
                    </div>

                    {/* Challenge info */}
                    {showChallengeInfo && video.challengeId && video.challengeTitle && (
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className="text-xs cursor-pointer hover:bg-accent"
                          onClick={(e) => {
                            e.stopPropagation();
                            onChallengeClick?.(video.challengeId!);
                            console.log('Challenge clicked:', video.challengeTitle);
                          }}
                          data-testid={`badge-challenge-${video.id}`}
                        >
                          {video.challengeTitle}
                        </Badge>
                      </div>
                    )}

                    {/* Tags */}
                    {video.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {video.tags.map((tag, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className="text-xs cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFilterTag(tag);
                              console.log('Filter by tag:', tag);
                            }}
                            data-testid={`tag-${video.id}-${index}`}
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Video actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className={`gap-1 ${video.isLiked ? 'text-red-500' : ''}`}
                          onClick={(e) => handleLike(video.id, e)}
                          data-testid={`button-like-${video.id}`}
                        >
                          <Heart className={`w-4 h-4 ${video.isLiked ? 'fill-current' : ''}`} />
                          {video.likes}
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="gap-1"
                          onClick={(e) => handleComment(video.id, e)}
                          data-testid={`button-comment-${video.id}`}
                        >
                          <MessageSquare className="w-4 h-4" />
                          {video.comments}
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="gap-1"
                          onClick={(e) => handleShare(video.id, e)}
                          data-testid={`button-share-${video.id}`}
                        >
                          <Share className="w-4 h-4" />
                          Share
                        </Button>
                      </div>

                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log('More options for video:', video.id);
                        }}
                        data-testid={`button-more-${video.id}`}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}