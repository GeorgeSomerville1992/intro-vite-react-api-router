import { createContext, useContext } from 'react';

const hook = [[], function() {}];

export const CartContext = createContext(hook);

