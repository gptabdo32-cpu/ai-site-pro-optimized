import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Send,
  Copy,
  Download,
  Code,
  Maximize2,
  Minimize2,
  RefreshCw,
  Trash2,
} from "lucide-react";

interface BuildResult {
  id: string;
  html: string;
  css: string;
  timestamp: Date;
}

export default function Builder() {
  const [promptInput, setPromptInput] = useState("");
  const [buildResults, setBuildResults] = useState<BuildResult[]>([
    {
      id: "1",
      html: `<div class="hero">
  <h1>Welcome to Your Website</h1>
  <p>Start building amazing websites with AI</p>
  <button>Get Started</button>
</div>`,
      css: `.hero {
  background: linear-gradient(135deg, #00d9ff, #d946ef);
  padding: 100px 20px;
  text-align: center;
  border-radius: 10px;
}

.hero h1 {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 20px;
}

.hero p {
  font-size: 18px;
  margin-bottom: 30px;
}

.hero button {
  background: #00d9ff;
  color: #050810;
  padding: 12px 30px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
}`,
      timestamp: new Date(),
    },
  ]);
  const [selectedBuild, setSelectedBuild] = useState<BuildResult | null>(
    buildResults[0] || null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [fullscreenPreview, setFullscreenPreview] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // تحديث معاينة iframe
  useEffect(() => {
    if (selectedBuild && iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }
              body {
                font-family: 'Inter', sans-serif;
                background: #0a0e27;
                color: #ffffff;
              }
              ${selectedBuild.css}
            </style>
          </head>
          <body>
            ${selectedBuild.html}
          </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [selectedBuild]);

  const handleBuild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setIsLoading(true);

    // محاكاة بناء الموقع
    setTimeout(() => {
      const newBuild: BuildResult = {
        id: Date.now().toString(),
        html: `<div class="container">
  <header>
    <h1>${promptInput.split(" ").slice(0, 3).join(" ")}</h1>
  </header>
  <main>
    <section class="content">
      <p>Your website content goes here</p>
    </section>
  </main>
</div>`,
        css: `.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  background: linear-gradient(135deg, #00d9ff, #d946ef);
  padding: 40px 20px;
  border-radius: 10px;
  margin-bottom: 30px;
  text-align: center;
}

header h1 {
  font-size: 42px;
  font-weight: bold;
  text-shadow: 0 0 10px rgba(0, 217, 255, 0.5);
}

main {
  background: rgba(15, 22, 41, 0.8);
  border: 1px solid rgba(26, 40, 71, 0.6);
  border-radius: 10px;
  padding: 40px;
}

.content {
  text-align: center;
}

.content p {
  font-size: 18px;
  color: #a0aec0;
  line-height: 1.6;
}`,
        timestamp: new Date(),
      };

      setBuildResults((prev) => [newBuild, ...prev]);
      setSelectedBuild(newBuild);
      setPromptInput("");
      setIsLoading(false);
    }, 1500);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
  };

  const handleDeleteBuild = (id: string) => {
    const newResults = buildResults.filter((b) => b.id !== id);
    setBuildResults(newResults);
    if (selectedBuild?.id === id && newResults.length > 0) {
      setSelectedBuild(newResults[0]);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 flex flex-col">
      {/* منطقة البناء الرئيسية */}
      <div className="flex-1 flex gap-4 p-4 md:p-6 overflow-hidden">
        {/* قائمة البناءات السابقة */}
        <div className="hidden lg:flex flex-col w-64 gap-4 overflow-y-auto">
          <div className="tech-card p-4">
            <h3 className="font-bold text-sm text-neon-cyan mb-3">
              BUILD HISTORY
            </h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {buildResults.map((build) => (
                <button
                  key={build.id}
                  onClick={() => setSelectedBuild(build)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedBuild?.id === build.id
                      ? "bg-neon-cyan/20 border border-neon-cyan/50"
                      : "border border-tech-border hover:border-neon-cyan/30"
                  }`}
                >
                  <p className="text-xs text-muted-foreground">
                    {build.timestamp.toLocaleTimeString()}
                  </p>
                  <p className="text-sm font-medium truncate mt-1">
                    Build #{build.id.slice(-4)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* منطقة البناء الرئيسية */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          {/* معاينة البناء */}
          <div className="flex-1 tech-card overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-tech-border/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
                <span className="text-sm font-tech text-neon-cyan">
                  LIVE_PREVIEW
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedBuild(selectedBuild)}
                  className="hover:bg-neon-cyan/10"
                >
                  <RefreshCw className="w-4 h-4 text-neon-cyan" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFullscreenPreview(!fullscreenPreview)}
                  className="hover:bg-neon-purple/10"
                >
                  {fullscreenPreview ? (
                    <Minimize2 className="w-4 h-4 text-neon-purple" />
                  ) : (
                    <Maximize2 className="w-4 h-4 text-neon-purple" />
                  )}
                </Button>
              </div>
            </div>

            {/* iframe للمعاينة */}
            <div className="flex-1 overflow-hidden bg-gradient-to-br from-tech-darker to-tech-dark">
              <iframe
                ref={iframeRef}
                className="w-full h-full border-none"
                title="Website Preview"
                sandbox="allow-scripts"
              />
            </div>
          </div>

          {/* منطقة الكود */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-96">
            {/* HTML Code */}
            <div className="tech-card overflow-hidden flex flex-col">
              <div className="flex items-center justify-between p-3 border-b border-tech-border/50">
                <span className="text-xs font-tech text-neon-purple">HTML</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    handleCopyCode(selectedBuild?.html || "")
                  }
                  className="hover:bg-neon-purple/10"
                >
                  <Copy className="w-3 h-3 text-neon-purple" />
                </Button>
              </div>
              <textarea
                value={selectedBuild?.html || ""}
                onChange={(e) => {
                  if (selectedBuild) {
                    setSelectedBuild({
                      ...selectedBuild,
                      html: e.target.value,
                    });
                  }
                }}
                className="flex-1 bg-tech-darker border-0 text-neon-green font-mono text-xs p-3 resize-none focus:outline-none focus:ring-1 focus:ring-neon-cyan"
                spellCheck="false"
              />
            </div>

            {/* CSS Code */}
            <div className="tech-card overflow-hidden flex flex-col">
              <div className="flex items-center justify-between p-3 border-b border-tech-border/50">
                <span className="text-xs font-tech text-neon-pink">CSS</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    handleCopyCode(selectedBuild?.css || "")
                  }
                  className="hover:bg-neon-pink/10"
                >
                  <Copy className="w-3 h-3 text-neon-pink" />
                </Button>
              </div>
              <textarea
                value={selectedBuild?.css || ""}
                onChange={(e) => {
                  if (selectedBuild) {
                    setSelectedBuild({
                      ...selectedBuild,
                      css: e.target.value,
                    });
                  }
                }}
                className="flex-1 bg-tech-darker border-0 text-neon-cyan font-mono text-xs p-3 resize-none focus:outline-none focus:ring-1 focus:ring-neon-cyan"
                spellCheck="false"
              />
            </div>
          </div>
        </div>
      </div>

      {/* منطقة الإدخال السفلية */}
      <div className="border-t border-tech-border/50 bg-tech-card p-4 md:p-6">
        <form onSubmit={handleBuild} className="max-w-7xl mx-auto">
          <div className="flex gap-3">
            <Textarea
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="صف موقعك المطلوب... (مثال: موقع محفظة احترافي مع صور وأزرار تفاعلية)"
              className="resize-none h-20 bg-tech-darker border-tech-border/50 text-foreground placeholder-muted-foreground"
              disabled={isLoading}
            />
            <div className="flex flex-col gap-2">
              <Button
                type="submit"
                className="btn-neon-cyan px-6 py-2 font-bold flex-1"
                disabled={isLoading || !promptInput.trim()}
              >
                <Send className="w-4 h-4 mr-2" />
                {isLoading ? "Building..." : "Build"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="px-4 py-2 border-neon-purple text-neon-purple hover:bg-neon-purple/10"
                onClick={() => {
                  if (selectedBuild) {
                    handleDeleteBuild(selectedBuild.id);
                  }
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
