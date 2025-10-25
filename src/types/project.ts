export interface Project {
  id: string;
  title: string;
  description: string | null;
  status: 'active' | 'completed';
  created_at: string;
  updated_at: string;
  user_id: string;
  organizationId?: string; // optional if backend includes it
}
