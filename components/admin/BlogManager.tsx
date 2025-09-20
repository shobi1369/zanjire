// FIX: Create BlogManager.tsx for creating, editing, and deleting blog posts.

import React, { useState, useEffect } from 'react';
import * as blogService from '../../services/blogService';
import { BlogPost } from '../../types';
import { PlusCircleIcon, EditIcon, TrashIcon, SaveIcon } from '../icons/Icons';

const BlogManager: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);
    const [isCreating, setIsCreating] = useState(false);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        setLoading(true);
        const fetchedPosts = await blogService.getPosts();
        setPosts(fetchedPosts);
        setLoading(false);
    };

    const handleSave = async () => {
        if (!editingPost || !editingPost.title || !editingPost.content) return;

        if (editingPost.$id) { // Update existing
            await blogService.updatePost(editingPost.$id, { title: editingPost.title, content: editingPost.content });
        } else { // Create new
            await blogService.addPost({ title: editingPost.title, content: editingPost.content });
        }
        
        setEditingPost(null);
        setIsCreating(false);
        await fetchPosts();
    };
    
    const handleDelete = async (postId: string) => {
        if (window.confirm('آیا از حذف این پست مطمئن هستید؟')) {
            await blogService.deletePost(postId);
            await fetchPosts();
        }
    };

    const handleCancel = () => {
        setEditingPost(null);
        setIsCreating(false);
    };

    const startCreating = () => {
        setEditingPost({ title: '', content: '' });
        setIsCreating(true);
    };

    const startEditing = (post: BlogPost) => {
        setEditingPost(post);
        setIsCreating(false);
    };

    if (loading) {
        return <p>در حال بارگذاری پست‌ها...</p>;
    }

    if (editingPost) {
        return (
            <div className="flex flex-col gap-4 animate-fade-in">
                <h2 className="text-2xl font-bold text-cyan-300">{isCreating ? 'ایجاد پست جدید' : 'ویرایش پست'}</h2>
                <input
                    type="text"
                    value={editingPost.title}
                    onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                    placeholder="عنوان پست"
                    className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <textarea
                    value={editingPost.content}
                    onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                    placeholder="محتوای پست..."
                    rows={10}
                    className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 font-sans"
                />
                <div className="flex items-center gap-4">
                    <button onClick={handleSave} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg">
                        <SaveIcon className="w-5 h-5" /> ذخیره
                    </button>
                    <button onClick={handleCancel} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">
                        انصراف
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-cyan-300">مدیریت بلاگ</h2>
                <button onClick={startCreating} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
                    <PlusCircleIcon className="w-5 h-5"/> پست جدید
                </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {posts.map(post => (
                    <div key={post.$id} className="bg-gray-700/50 p-3 rounded-lg flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-white">{post.title}</h3>
                            <p className="text-xs text-gray-400">
                                منتشر شده در: {new Date(post.createdAt).toLocaleDateString('fa-IR')}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={() => startEditing(post)} className="text-cyan-400 hover:text-cyan-300">
                                <EditIcon className="w-5 h-5"/>
                            </button>
                            <button onClick={() => handleDelete(post.$id)} className="text-red-500 hover:text-red-400">
                                <TrashIcon className="w-5 h-5"/>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogManager;
