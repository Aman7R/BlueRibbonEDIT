import styled, { css } from 'styled-components'

export const Container = styled.div`
  flex-grow: 1;
  margin: 0 auto;
  padding: 0 16px;
  position: relative;
  width: auto;
  height: 100%;
  
  @media (min-width: 768px) {
    padding: 0 24px;
  }
  
  @media (min-width: 1024px) {
    width: 960px;
    padding: 0 32px;
  }
  @media (min-width: 1216px) {
    width: 1152px;
  }
  @media (min-width: 1408px) {
    width: 1244px;
  }
  ${(props) =>
    props.fluid &&
    css`
      margin: 0;
      padding: 0;
      max-width: 100%;
    `}
`

export const Flex = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: ${(props) => (props.wrap ? 'wrap' : 'nowrap')};

  ${(props) =>
    props.spaceBetween &&
    css`
      justify-content: space-between;
    `}
  ${(props) =>
    props.spaceAround &&
    css`
      justify-content: space-around;
    `}
    ${(props) =>
    props.flexEnd &&
    css`
      justify-content: flex-end;
    `}
  ${(props) =>
    props.alignTop &&
    css`
      align-items: flex-start;
    `}
    ${(props) =>
    props.noHeight &&
    css`
      height: 0;
    `}
    
  @media (max-width: 768px) {
    ${(props) =>
      props.mobileColumn &&
      css`
        flex-direction: column;
        align-items: flex-start;
      `}
  }
`

export const Cursor = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 32px;
  height: 32px;
  background: ${(props) => props.theme.red};
  border-radius: 100%;
  transform: translate(-50%, -50%);
  transition: all 0.1s ease-out;
  transition-property: width, height, border;
  will-change: width, height, transform, border;
  pointer-events: none;
  z-index: 999;
  
  /* Hide cursor on touch devices */
  @media (hover: none) and (pointer: coarse), (max-width: 768px) {
    display: none !important;
  }

  &.pointer {
    border: 4px solid ${(props) => props.theme.text} !important;
  }

  &.hovered {
    background: transparent !important;
    width: 56px;
    height: 56px;
    border: 4px solid ${(props) => props.theme.red};
  }
  &.nav-open {
    background: ${(props) => props.theme.text};
  }
  &.locked {
    background: transparent !important;
    width: 56px;
    height: 56px;
    border: 4px solid ${(props) => props.theme.red};
    top: ${(props) => props.theme.top} !important;
    left: ${(props) => props.theme.left} !important;
  }
`
