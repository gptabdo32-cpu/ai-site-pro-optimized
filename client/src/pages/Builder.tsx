import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Send,
  Copy,
  Download,
  Eye,
  Code,
  Settings,
  Plus,
  Trash2,
  Maximize2,
  Minimize2,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Component {
  id: string;
  type: string;
  props: Record<string, unknown>;
}

export default function Builder() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI website builder. Describe your website idea and I'll help you create it.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [components, setComponents] = useState<Component[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [fullscreenPreview, setFullscreenPreview] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I've processed your request. I'm adding components to your website. You can see the preview on the right side.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);

      // Add sample component
      if (components.length < 5) {
        setComponents((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: "section",
            props: { title: `Section ${prev.length + 1}` },
          },
        ]);
      }
    }, 1000);
  };

  const removeComponent = (id: string) => {
    setComponents((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-background pt-20 flex">
      {/* Chat Panel */}
      <div className="flex-1 flex flex-col border-r border-tech-border/50 max-w-2xl">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.role === "user"
                    ? "bg-neon-cyan/20 border border-neon-cyan/50 text-foreground"
                    : "tech-card border-neon-purple/30"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="tech-card px-4 py-3">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-neon-purple animate-bounce delay-100" />
                  <div className="w-2 h-2 rounded-full bg-neon-pink animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-tech-border/50 p-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Describe your website idea..."
              className="resize-none h-12 bg-tech-card border-tech-border/50"
              disabled={isLoading}
            />
            <Button
              type="submit"
              className="btn-neon-cyan px-4 py-2"
              disabled={isLoading || !inputValue.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>

      {/* Preview/Editor Panel */}
      <div className="flex-1 flex flex-col max-w-2xl border-r border-tech-border/50">
        {/* Toolbar */}
        <div className="border-b border-tech-border/50 p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button
              variant={previewMode ? "default" : "outline"}
              size="sm"
              onClick={() => setPreviewMode(!previewMode)}
              className={previewMode ? "btn-neon-cyan" : ""}
            >
              <Eye className="w-4 h-4 mr-2" />
              {previewMode ? "Preview" : "Edit"}
            </Button>
            <Button variant="outline" size="sm">
              <Code className="w-4 h-4 mr-2" />
              Code
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFullscreenPreview(!fullscreenPreview)}
            >
              {fullscreenPreview ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {components.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Plus className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Start describing your website to add components
                </p>
              </div>
            </div>
          ) : (
            components.map((component) => (
              <div
                key={component.id}
                className="tech-card group hover:border-neon-cyan/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs font-tech text-neon-cyan">
                      {component.type.toUpperCase()}
                    </p>
                    <p className="text-sm font-semibold mt-1">
                      {String(component.props.title || "Component")}
                    </p>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-neon-purple/10"
                    >
                      <Settings className="w-4 h-4 text-neon-purple" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeComponent(component.id)}
                      className="hover:bg-neon-pink/10"
                    >
                      <Trash2 className="w-4 h-4 text-neon-pink" />
                    </Button>
                  </div>
                </div>
                <div className="h-20 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 rounded border border-tech-border/50 flex items-center justify-center">
                  <p className="text-xs text-muted-foreground">
                    Component Preview
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Properties Panel */}
      <div className="w-80 border-l border-tech-border/50 p-4 overflow-y-auto hidden lg:flex flex-col">
        <h3 className="font-bold text-lg mb-4">Properties</h3>
        {components.length > 0 ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Title</label>
              <Input
                placeholder="Enter title"
                className="bg-tech-card border-tech-border/50"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Description
              </label>
              <Textarea
                placeholder="Enter description"
                className="bg-tech-card border-tech-border/50 resize-none h-24"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Color</label>
              <div className="flex gap-2">
                {[
                  "neon-cyan",
                  "neon-purple",
                  "neon-pink",
                  "neon-green",
                ].map((color) => (
                  <button
                    key={color}
                    className={`w-8 h-8 rounded-lg border-2 border-transparent hover:border-foreground transition-all bg-${color}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
            Select a component to edit
          </div>
        )}
      </div>
    </div>
  );
}
