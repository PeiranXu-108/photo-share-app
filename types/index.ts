// Global type definitions for the Photo Share App

export interface User {
  _id: string;
  first_name: string;
  last_name: string;
  location?: string;
  description?: string;
  occupation?: string;
  login_name: string;
  password_digest: string;
  salt: string;
  total_likes: number;
  __v?: number;
  // Additional fields from server response
  mostRecentPhotoName?: string;
  mostRecentPhotoDate?: string;
  mostCommentedPhotoName?: string;
  commentsCount?: number;
  logged_user_first_name?: string;
  logged_user_last_name?: string;
  logged_user_id?: string;
}

export interface Photo {
  _id: string;
  user_id: string;
  file_name: string;
  date_time: string;
  likes: string[];
  comments: Comment[];
  __v?: number;
}

export interface Comment {
  _id: string;
  comment: string;
  date_time: string;
  user_id: string;
  user?: {
    first_name: string;
    last_name: string;
  };
}

export interface LoginUser {
  id: string;
  first_name: string;
  last_name: string;
  login_name?: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PhotoUploadResponse {
  photo_id: string;
  message: string;
}

export interface LikeResponse {
  likes: string[];
  message: string;
}

export interface CommentResponse {
  comment: Comment;
  message: string;
}

// Component Props Interfaces
export interface UserListProps {
  loginUser?: LoginUser;
}

export interface UserDetailProps {
  match: {
    params: {
      [key: string]: string;
      userId: string;
    };
  } | null;
  onUserNameChange: (name: string) => void;
  onLoginUserChange: (user: LoginUser | null) => void;
  loginUser?: LoginUser;
}

export interface UserPhotosProps {
  match: {
    params: {
      [key: string]: string;
      userId: string;
    };
  } | null;
  onUserNameChange: (name: string) => void;
  onLoginUserChange: (user: LoginUser | null) => void;
  loginUser?: LoginUser;
  photoIsUploaded: boolean;
}

export interface TopBarProps {
  onLoginUserChange: (user: LoginUser | null) => void;
  onPhotoUpload: () => void;
  userName?: string;
  loginUser?: LoginUser;
}

export interface LoginRegisterProps {
  onLoginUserChange: (user: LoginUser | null) => void;
  loginUser?: LoginUser;
}

export interface CommentDialogProps {
  photoId?: string;
  onClose?: () => void;
  onCommentAdded?: () => void;
  onCommentSumbit?: () => void;
}

// API Request/Response Types
export interface LoginRequest {
  login_name: string;
  password: string;
}

export interface RegisterRequest {
  login_name: string;
  password: string;
  first_name: string;
  last_name: string;
  location?: string;
  description?: string;
  occupation?: string;
}

export interface PhotoUploadRequest {
  file: File;
  userId: string;
}

export interface CommentRequest {
  comment: string;
  photoId: string;
}

// State Management Types
export interface AppState {
  photoIsUploaded: boolean;
  userName?: string;
  loginUser?: LoginUser;
}

// Route Parameters
export interface RouteParams {
  userId?: string;
  photoId?: string;
}
