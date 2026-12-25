import { vi } from 'vitest';

// jsdom は scrollIntoView を実装していない
Element.prototype.scrollIntoView = vi.fn();
