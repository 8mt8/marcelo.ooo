'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import TextareaAutosize from 'react-textarea-autosize';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Eye, Edit, HelpCircle } from 'lucide-react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minRows?: number;
}

export function MarkdownEditor({ value, onChange, placeholder, minRows = 10 }: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<'write' | 'preview' | 'help'>('write');

  const markdownHelp = `
# Markdown Help

## Headers
\`# H1\`
\`## H2\`
\`### H3\`

## Emphasis
\`**bold**\` → **bold**
\`*italic*\` → *italic*
\`~~strikethrough~~\` → ~~strikethrough~~

## Lists
\`- Item 1\`
\`- Item 2\`
\`  - Nested item\`

\`1. First item\`
\`2. Second item\`

## Links & Images
\`[Link text](https://example.com)\`
\`![Alt text](image-url.jpg)\`

## Code
\`\`\`inline code\`\`\`

\`\`\`\`\`javascript
// Code block
function hello() {
  console.log('Hello, world!');
}
\`\`\`\`\`

## Blockquotes
\`> This is a blockquote\`

## Tables
\`| Column 1 | Column 2 |\`
\`|----------|----------|\`
\`| Cell 1   | Cell 2   |\`
  `;

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden dark:border-gray-600">
      {/* Tab Header */}
      <div className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex">
          <button
            onClick={() => setActiveTab('write')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'write'
                ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-white dark:bg-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <Edit className="inline h-4 w-4 mr-1" />
            Write
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'preview'
                ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-white dark:bg-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <Eye className="inline h-4 w-4 mr-1" />
            Preview
          </button>
          <button
            onClick={() => setActiveTab('help')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'help'
                ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-white dark:bg-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <HelpCircle className="inline h-4 w-4 mr-1" />
            Help
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white dark:bg-gray-900">
        {activeTab === 'write' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <TextareaAutosize
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder || 'Write your content in Markdown...'}
              minRows={minRows}
              className="w-full p-4 text-sm font-mono border-none outline-none resize-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500"
            />
          </motion.div>
        )}

        {activeTab === 'preview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="p-4 min-h-64"
          >
            {value.trim() ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                className="prose prose-sm max-w-none dark:prose-invert prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:leading-relaxed prose-a:text-brand-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-brand-400"
              >
                {value}
              </ReactMarkdown>
            ) : (
              <div className="text-gray-500 dark:text-gray-400 italic text-center py-8">
                Nothing to preview yet. Start writing in the Write tab!
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'help' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="p-4 min-h-64"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              className="prose prose-sm max-w-none dark:prose-invert prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:leading-relaxed prose-a:text-brand-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-brand-400"
            >
              {markdownHelp}
            </ReactMarkdown>
          </motion.div>
        )}
      </div>
    </div>
  );
}