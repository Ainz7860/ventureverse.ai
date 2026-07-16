export interface Project {
  id: string;
  name: string;
  description?: string;
  goals: string[];
  status: "active" | "archived" | "completed";
  createdAt: string;
  updatedAt: string;
  owner?: string;
  isFavorite?: boolean;
}

export type ResourceType = "project" | "decision" | "document" | "report" | "research" | "presentation" | "mentor_response";
export type ActivityType = "project_created" | "project_edited" | "decision_created" | "document_uploaded" | "research_saved" | "report_generated" | "presentation_generated" | "mentor_conversation";

export interface ActivityEvent {
  id: string;
  projectId: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  link?: string; // Optional link to jump to the resource
}

export interface Comment {
  id: string;
  projectId: string;
  resourceId?: string; 
  resourceType: ResourceType;
  content: string;
  createdAt: string;
  author: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  tags?: string[];
  createdAt: string;
}

export interface Bookmark {
  id: string;
  projectId: string;
  resourceId: string;
  resourceType: ResourceType;
  title: string;
  description?: string;
  createdAt: string;
}
