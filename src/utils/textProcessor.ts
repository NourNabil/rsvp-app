import { lexer } from 'marked';

export interface WordItem {
    text: string;
    isBold?: boolean;
    isItalic?: boolean;
}

export const processText = (text: string): WordItem[] => {
    const tokens = lexer(text);
    const words: WordItem[] = [];

    const processToken = (token: any, isBold = false, isItalic = false) => {
        if (token.type === 'text' || token.type === 'paragraph' || token.type === 'escape') {
            if (token.tokens) {
                token.tokens.forEach((t: any) => processToken(t, isBold, isItalic));
            } else {
                // Split by whitespace but keep the structure flat for RSVP
                const rawWords = token.text.split(/\s+/).filter((w: string) => w.length > 0);
                rawWords.forEach((w: string) => {
                    words.push({
                        text: w,
                        isBold,
                        isItalic
                    });
                });
            }
        } else if (token.type === 'strong') {
            if (token.tokens) {
                token.tokens.forEach((t: any) => processToken(t, true, isItalic));
            }
        } else if (token.type === 'em') {
            if (token.tokens) {
                token.tokens.forEach((t: any) => processToken(t, isBold, true));
            }
        } else if (token.type === 'space') {
            // Ignore pure space tokens
        } else {
            // Fallback for other types (links, etc.) -> just treat contents as normal text if possible
            if (token.tokens) {
                token.tokens.forEach((t: any) => processToken(t, isBold, isItalic));
            } else if (token.text) {
                const rawWords = token.text.split(/\s+/).filter((w: string) => w.length > 0);
                rawWords.forEach((w: string) => {
                    words.push({
                        text: w,
                        isBold,
                        isItalic
                    });
                });
            }
        }
    };

    tokens.forEach(token => processToken(token));
    return words;
};
