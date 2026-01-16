export async function getUser(){
    // Return mock data to avoid network issues
    return [
        { id: 1, title: 'Welcome to Next.js', body: 'This is the first post about Next.js development.' },
        { id: 2, title: 'React Best Practices', body: 'Learn the best practices for React development.' },
        { id: 3, title: 'JavaScript Tips', body: 'Useful JavaScript tips and tricks for developers.' },
        { id: 4, title: 'Web Development Guide', body: 'A comprehensive guide to modern web development.' }
    ];
}
