import React, { useState, useEffect } from 'react';
import * as blogService from '../services/blogService';
import { BlogPost } from '../types';
import PostView from './PostView';
import { BlogIcon } from './icons/Icons';

const BlogScreen: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            const fetchedPosts = await blogService.getPosts();
            setPosts(fetchedPosts);
            setLoading(false);
        };
        fetchPosts();
    }, []);

    if (loading) {
        return <div className="text-center p-8">در حال بارگذاری پست‌ها...</div>;
    }

    if (selectedPost) {
        return <PostView post={selectedPost} onBack={() => setSelectedPost(null)} />;
    }

    return (
        <div className="animate-fade-in-up flex-grow flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-700 pb-3">
                <BlogIcon className="w-8 h-8 text-purple-400" />
                <h2 className="text-2xl font-bold text-cyan-300">بلاگ زنجیرشکن</h2>
            </div>
            
            {posts.length === 0 ? (
                <p className="text-center text-gray-400 p-8">هیچ پستی برای نمایش وجود ندارد.</p>
            ) : (
                <div className="space-y-4 flex-grow overflow-y-auto pr-2">
                    {posts.map(post => (
                        <div 
                            key={post.$id} 
                            className="bg-gray-700/50 p-4 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors"
                            onClick={() => setSelectedPost(post)}
                        >
                            <h3 className="font-bold text-lg text-white">{post.title}</h3>
                            <p className="text-xs text-gray-400 mb-2">
                                منتشر شده در: {new Date(post.createdAt).toLocaleDateString('fa-IR')}
                            </p>
                            <p className="text-sm text-gray-300">
                                {post.content.substring(0, 100)}...
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BlogScreen;
