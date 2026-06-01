/**
 * API Helpers to clean up courses after test runs
 */

export async function loginViaApi(username: string, password: string): Promise<string> {
  const baseUrl = process.env.BASE_URL || 'https://app.tophat.com';
  const formData = new URLSearchParams();
  formData.append('username', username);
  formData.append('password', password);

  const response = await fetch(`${baseUrl}/auth/`, {
    method: 'POST',
    headers: {
      'Platform': 'WEB',
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: formData.toString()
  });

  if (!response.ok) {
    throw new Error(`API login failed with status: ${response.status}`);
  }

  const jwt = response.headers.get('TH_JWT');
  if (!jwt) {
    throw new Error('Failed to retrieve TH_JWT token from response headers');
  }

  return jwt;
}

export async function deleteCourseViaApi(courseId: number, jwt: string): Promise<void> {
  const baseUrl = process.env.BASE_URL || 'https://app.tophat.com';

  // 1. Unenroll from course (DELETE /api/v2/course_memberships/?course={courseId})
  const unenrollResponse = await fetch(`${baseUrl}/api/v2/course_memberships/?course=${courseId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${jwt}`,
      'Content-Type': 'application/json'
    }
  });

  if (!unenrollResponse.ok && unenrollResponse.status !== 404) {
    console.warn(`Unenroll course ${courseId} warning status: ${unenrollResponse.status}`);
  }

  // 2. Delete the course (DELETE /api/v3/course/${courseId}/)
  const deleteResponse = await fetch(`${baseUrl}/api/v3/course/${courseId}/`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${jwt}`,
      'Content-Type': 'application/json'
    }
  });

  if (!deleteResponse.ok) {
    throw new Error(`Failed to delete course ${courseId} with status: ${deleteResponse.status}`);
  }
}
