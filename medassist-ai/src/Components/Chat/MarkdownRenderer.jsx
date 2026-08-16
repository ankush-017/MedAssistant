import ReactMarkdown from "react-markdown";

export default function MarkdownRenderer({ content }) {
  return (
    <div className="prose prose-slate max-w-none leading-7 prose-p:my-3 prose-ul:my-3 prose-li:my-1 prose-headings:text-slate-800 prose-strong:text-slate-900 prose-code:text-pink-600 prose-pre:bg-slate-900 prose-pre:text-white prose-pre:rounded-xl prose-pre:p-4">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}