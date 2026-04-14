import { useState } from "react";
import { Copy } from "lucide-react";

export default function CopyableUUID({ value }) {
  const [copied, setCopied] = useState(false);

  const formatUUID = (id) => {
    if (!id) return "";
    return `${id.slice(0, 8)}...${id.slice(-6)}`;
  };

  const copyToClipboard = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="flex items-center gap-2 font-mono text-xs bg-white px-2 py-1 rounded border border-gray-200 text-gray-500 flex-1 min-w-0"
      title={value}
    >
      <span className="truncate">{formatUUID(value)}</span>
      <button
        onClick={copyToClipboard}
        className="text-gray-400 hover:text-gray-600 transition shrink-0"
      >
        {copied ? "✓" : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}