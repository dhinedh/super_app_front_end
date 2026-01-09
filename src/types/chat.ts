// Add to src/types/chat.ts

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  avatar?: string;
}

export interface ChatItem {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  status: 'active' | 'scheduled' | 'completed';
  type: 'call' | 'scheduled' | 'review';
}

export interface Message {
  id: string;
  text: string;
  sender: 'doctor' | 'patient';
  timestamp?: Date;
}

export interface ChatNavigationParams {
  ChatList: undefined;
  ChatConversation: {doctor: Doctor | ChatItem};
  VideoCall: undefined;
}