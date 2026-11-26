import { createContext, useContext } from 'react';
import { defaultContent, type Content } from './content';

/** The active locale's content. A language switcher only needs to change this value. */
export const ContentContext = createContext<Content>(defaultContent);

export const useContent = () => useContext(ContentContext);
