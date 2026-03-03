import { useState, useEffect } from 'react';
import { X, Lightbulb, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AISuggestion, useAISuggestions } from '@/hooks/useAISuggestions';

const priorityColors = {
  high: 'border-neon-pink bg-neon-pink/5',
  medium: 'border-neon-purple bg-neon-purple/5',
  low: 'border-neon-blue bg-neon-blue/5',
};

const typeIcons = {
  design: <Lightbulb className="w-5 h-5 text-neon-cyan" />,
  content: <Info className="w-5 h-5 text-neon-purple" />,
  performance: <AlertCircle className="w-5 h-5 text-neon-pink" />,
  seo: <CheckCircle2 className="w-5 h-5 text-neon-green" />,
  accessibility: <Lightbulb className="w-5 h-5 text-neon-orange" />,
};

interface AISuggestionsWidgetProps {
  context?: {
    pageType?: string;
    userBehavior?: string;
    deviceType?: string;
    performanceMetrics?: Record<string, number>;
  };
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  maxSuggestions?: number;
}

export function AISuggestionsWidget({
  context,
  position = 'bottom-right',
  maxSuggestions = 3,
}: AISuggestionsWidgetProps) {
  const { suggestions, generateSuggestions, dismissSuggestion, acceptSuggestion } =
    useAISuggestions();
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Generate suggestions on mount
    if (context) {
      generateSuggestions(context);
    }
  }, [context, generateSuggestions]);

  useEffect(() => {
    setUnreadCount(suggestions.length);
  }, [suggestions]);

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
  };

  const visibleSuggestions = suggestions.slice(0, maxSuggestions);

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative p-4 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple hover:shadow-lg transition-all hover:scale-110 animate-pulse"
          title="AI Suggestions"
        >
          <Lightbulb className="w-6 h-6 text-white" />
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 bg-neon-pink text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>
      )}

      {/* Suggestions Panel */}
      {isOpen && (
        <div className="w-96 max-w-[calc(100vw-2rem)] bg-card border border-border rounded-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 p-4 flex items-center justify-between border-b border-border">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-neon-cyan" />
              <h3 className="font-semibold text-foreground">AI Suggestions</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-accent rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Suggestions List */}
          <div className="max-h-96 overflow-y-auto">
            {visibleSuggestions.length > 0 ? (
              <div className="space-y-2 p-4">
                {visibleSuggestions.map((suggestion) => (
                  <SuggestionCard
                    key={suggestion.id}
                    suggestion={suggestion}
                    onDismiss={() => dismissSuggestion(suggestion.id)}
                    onAccept={() => acceptSuggestion(suggestion.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-neon-green/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  No suggestions at the moment. Great job!
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {visibleSuggestions.length > 0 && (
            <div className="border-t border-border p-3 bg-background/50">
              <p className="text-xs text-muted-foreground text-center">
                {unreadCount} suggestion{unreadCount !== 1 ? 's' : ''} available
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface SuggestionCardProps {
  suggestion: AISuggestion;
  onDismiss: () => void;
  onAccept: () => void;
}

function SuggestionCard({ suggestion, onDismiss, onAccept }: SuggestionCardProps) {
  const priorityColor = priorityColors[suggestion.priority];
  const icon = typeIcons[suggestion.type];

  return (
    <div
      className={`border rounded-lg p-3 transition-all hover:shadow-md ${priorityColor}`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5">{icon}</div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-foreground mb-1">
            {suggestion.title}
          </h4>
          <p className="text-xs text-muted-foreground mb-3">
            {suggestion.description}
          </p>

          {/* Priority Badge */}
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 bg-background/50 rounded text-xs font-medium text-foreground capitalize">
              {suggestion.priority}
            </span>
            <span className="inline-block px-2 py-1 bg-background/50 rounded text-xs font-medium text-foreground capitalize">
              {suggestion.type}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex-shrink-0 flex gap-1">
          <button
            onClick={onAccept}
            className="p-1 hover:bg-background/50 rounded transition-colors"
            title="Accept suggestion"
          >
            <CheckCircle2 className="w-4 h-4 text-neon-green" />
          </button>
          <button
            onClick={onDismiss}
            className="p-1 hover:bg-background/50 rounded transition-colors"
            title="Dismiss"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AISuggestionsWidget;
