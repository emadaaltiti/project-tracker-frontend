import api from './api';

export async function getProjects() {
    const res = await api.get('/api/projects');
    return res.data.data;
}

export async function createProject(project: {
    title: string;
    description?: string;
    status?: 'ACTIVE' | 'COMPLETED';
}) {
    const res = await api.post('/api/projects', project);
    return res.data.data;
}

export async function updateProject(id: string, project: any) {
    const res = await api.put(`/api/projects/${id}`, project);
    return res.data.data;
}

export async function deleteProject(id: string) {
    const res = await api.delete(`/api/projects/${id}`);
    return res.data.data;
}
