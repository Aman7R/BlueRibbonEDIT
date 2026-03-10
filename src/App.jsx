import React from 'react'
import Layout from './Layout.jsx'
import HomeBanner from './components/homepage/HomeBanner.jsx'
import HomeFeature from './components/homepage/HomeFeature.jsx'
import HomeAbout from './components/homepage/HomeAbout.jsx'
import HomeContent from './components/homepage/HomeContent.jsx'
import { GlobalProvider, useGlobalDispatchContext, useGlobalStateContext } from './context/globalContext.jsx'

const Wrapper = () => {
  const dispatch = useGlobalDispatchContext()
  const { cursorStyles } = useGlobalStateContext()

  const onCursor = (cursorType) => {
    cursorType = (cursorStyles.includes(cursorType) && cursorType) || false
    dispatch({ type: 'CURSOR_TYPE', cursorType: cursorType })
  }

  return (
    <>
      <HomeBanner onCursor={onCursor} />
      <HomeContent />
      <HomeFeature onCursor={onCursor} />
      <HomeAbout onCursor={onCursor} />
    </>
  )
}

function App() {
  return (
    <GlobalProvider>
      <Layout>
        <Wrapper />
      </Layout>
    </GlobalProvider>
  )
}

export default App
