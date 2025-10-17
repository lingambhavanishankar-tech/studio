"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getAISuggestions } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2 } from 'lucide-react';

export default function AIEnhancer() {
    const [text, setText] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setSuggestions([]);

        const result = await getAISuggestions(text);
        
        if (result.error) {
            setError(result.error);
        } else {
            setSuggestions(result.suggestions);
        }

        setIsLoading(false);
    };

    return (
        <div className="grid gap-4 py-4">
            <Textarea
                placeholder="Paste your content here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={8}
                disabled={isLoading}
            />
            <Button onClick={handleGenerate} disabled={isLoading || !text}>
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                    </>
                ) : (
                    <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Generate Suggestions
                    </>
                )}
            </Button>

            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {suggestions.length > 0 && (
                 <div className="space-y-4">
                    <h4 className="font-semibold text-primary">Suggestions:</h4>
                    <ul className="space-y-3">
                        {suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 mt-0.5 text-primary flex-shrink-0" />
                                <span className="text-muted-foreground">{suggestion}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
