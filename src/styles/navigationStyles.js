import { styled } from 'styled-components'
import { motion } from 'framer-motion'

export const Nav = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: block;
  background: ${(props) => props.theme.red};
  color: #000;
  z-index: 100;
  overflow: hidden;
`

export const NavHeader = styled.div`
  position: relative;
  top: 48px;
  
  @media (min-width: 768px) {
    top: 72px;
  }
  
  h2 {
    color: ${(props) => props.theme.background};
    font-size: 1.2rem;
    
    @media (min-width: 768px) {
      font-size: 1.5rem;
    }
  }
`

export const CloseNav = styled.div`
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
      background: ${(props) => props.theme.background};
      margin: 6px;
      
      @media (min-width: 768px) {
        width: 36px;
        height: 8px;
        margin: 8px;
      }
    }
  }
`

export const NavList = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  
  ul {
    padding: 0;
    margin: 0;
    
    li {
      list-style: none;
      font-size: 1.5rem;
      text-transform: uppercase;
      font-weight: 900;
      height: 56px;
      line-height: 56px;
      overflow: hidden;
      
      @media (min-width: 480px) {
        font-size: 2rem;
        height: 72px;
        line-height: 72px;
      }
      
      @media (min-width: 768px) {
        font-size: 2.5rem;
        height: 80px;
        line-height: 80px;
      }
      
      @media (min-width: 1024px) {
        font-size: 3rem;
        height: 96px;
        line-height: 96px;
      }
      
      .link {
        color: ${(props) => props.theme.background};
        position: relative;
        display: flex;
        align-items: center;
        
        .arrow {
          height: 40px;
          margin-right: 8px;
          display: none;
          
          @media (min-width: 768px) {
            display: block;
            height: 56px;
          }
          
          @media (min-width: 1024px) {
            height: 76px;
          }
          
          svg {
            width: 60px;
            
            @media (min-width: 768px) {
              width: 80px;
            }
            
            @media (min-width: 1024px) {
              width: 100px;
            }
            
            path {
              fill: ${(props) => props.theme.background};
            }
          }
        }
      }
    }
  }
`

export const NavFooter = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 24px 0;
  
  @media (min-width: 768px) {
    bottom: -20px;
    padding: 40px 0;
  }
  
  @media (min-width: 1024px) {
    bottom: -50px;
    padding: 56px 0;
  }
  
  p {
    color: ${(props) => props.theme.background};
    font-size: 0.8rem;
    
    @media (min-width: 768px) {
      font-size: 1rem;
    }
  }
  
  svg {
    path {
      fill: ${(props) => props.theme.background};
    }
  }
`

export const NavVideos = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  height: 100%;
  width: 100%;
  background: #000;
  display: none;
  
  @media (min-width: 1024px) {
    display: block;
    left: 28%;
  }
  
  .reveal {
    width: 100%;
    background: ${(props) => props.theme.red};
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
  }
  
  .video {
    background: #000;
    position: absolute;
    height: 100%;
    margin: 0;
    z-index: -1;
    
    video {
      height: 100%;
    }
  }
`
