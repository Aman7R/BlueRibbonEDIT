import styled from 'styled-components'
import { motion } from 'framer-motion'

export const HeaderNav = styled(motion.div)`
  height: 0px;
  width: 100%;
  position: absolute;
  top: 48px;
  right: 0;
  left: 0;
  z-index: 99;
  
  @media (min-width: 768px) {
    top: 72px;
  }
`

export const Logo = styled.div`
  a {
    font-size: 1.4rem;
    font-weight: 800;
    color: ${(props) => props.theme.text};
    
    @media (min-width: 768px) {
      font-size: 1.8rem;
    }
  }
  span {
    height: 0.75rem;
    width: 0.75rem;
    background: ${(props) => props.theme.red};
    margin: 0 4px;
    border-radius: 100%;
    display: inline-block;
    position: relative;
    bottom: 2px;
    
    @media (min-width: 768px) {
      height: 1rem;
      width: 1rem;
    }
  }
`

export const Menu = styled.div`
  button {
    transform-origin: center;
    border: none;
    padding: 12px;
    background: none;
    outline: none;
    cursor: pointer;
    
    @media (min-width: 768px) {
      padding: 20px;
    }
    
    span {
      width: 28px;
      height: 6px;
      display: block;
      background: ${(props) => props.theme.text};
      margin: 6px;
      
      @media (min-width: 768px) {
        width: 36px;
        height: 8px;
        margin: 8px;
      }
    }
  }
`
