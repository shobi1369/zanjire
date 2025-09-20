import React from 'react';
import { BlogPost } from '../types';

interface PostViewProps {
    post: BlogPost;
    onBack: () => void;
}

const PostView: React.FC<PostViewProps> = ({ post, onBack }) => {
    return (
        <div className="animate-fade-in flex flex-col h-full">
            <div className="flex-grow overflow-y-auto pr-2">
                <h2 className="text-3xl font-bold text-cyan-300 mb-2">{post.title}</h2>
                <p className="text-xs text-gray-400 mb-6">
                    منتشر شده در: {new Date(post.createdAt).toLocaleDateString('fa-IR')}
                </p>
                <div className="prose prose-invert text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {post.content}
                </div>
            </div>
            <div className="mt-6 flex-shrink-0">
                 <button
                    onClick={onBack}
                    className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    → بازگشت به لیست پست‌ها
                </button>
            </div>
        </div>
    );
};

export default PostView;
