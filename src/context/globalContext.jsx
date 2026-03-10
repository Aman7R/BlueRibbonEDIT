import React, { createContext, useReducer, useContext } from 'react'

const GlobalStateContext = createContext()
const GlobalDispatchContext = createContext()

const globalReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME': {
      return { ...state, currentTheme: action.theme }
    }
    case 'CURSOR_TYPE': {
      return { ...state, cursorType: action.cursorType }
    }
    default: {
      throw new Error(`Unhandled action type : ${action.type}`)
    }
  }
}

const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    return window.localStorage.getItem('theme') === null
      ? 'dark'
      : window.localStorage.getItem('theme')
  }
  return 'dark'
}

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(globalReducer, {
    currentTheme: getInitialTheme(),
    cursorType: false,
    cursorStyles: ['pointer', 'hovered', 'locked'],
  })
  
  return (
    <GlobalDispatchContext.Provider value={dispatch}>
      <GlobalStateContext.Provider value={state}>
        {children}
      </GlobalStateContext.Provider>
    </GlobalDispatchContext.Provider>
  )
}

// Custom hooks
export const useGlobalStateContext = () => useContext(GlobalStateContext)
export const useGlobalDispatchContext = () => useContext(GlobalDispatchContext)
