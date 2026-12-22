const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function fetchProjects(): Promise<any[]> {
  const res = await fetch(`${API_URL}/api/v1/projects`, {
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch projects');
  }

  const data = await res.json();
  return data.data || [];
}

export async function fetchTechnologies(): Promise<any[]> {
  const res = await fetch(`${API_URL}/api/v1/technologies`, {
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch technologies');
  }

  const data = await res.json();
  return data.data || [];
}

export async function fetchExperience(): Promise<any[]> {
  const res = await fetch(`${API_URL}/api/v1/experience`, {
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch experience');
  }

  const data = await res.json();
  return data.data || [];
}
