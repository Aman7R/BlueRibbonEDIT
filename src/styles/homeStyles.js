import styled from 'styled-components'
import { motion } from 'framer-motion'

export const Banner = styled.div`
  background: ${(props) => props.theme.background};
  height: 100vh;
  width: 100%;
  position: relative;
  margin-bottom: 120px;
  
  @media (min-width: 768px) {
    margin-bottom: 200px;
  }
  
  @media (min-width: 1024px) {
    margin-bottom: 296px;
  }
`

export const Video = styled.div`
  height: 100%;
  width: 100%;
  video {
    object-fit: cover;
    width: 100%;
    height: 100%;
  }
`

export const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  display: block;
`

export const BannerTitle = styled(motion.h1)`
  position: absolute;
  bottom: -40px;
  left: 8px;
  color: ${(props) => props.theme.text};
  pointer-events: none;
  
  @media (min-width: 768px) {
    bottom: -80px;
    left: 0;
  }
  
  @media (min-width: 1024px) {
    bottom: -120px;
    left: -18px;
  }
`

export const Headline = styled(motion.span)`
  display: block;
  font-size: 5rem;
  font-weight: 900;
  line-height: 0.85;
  
  @media (min-width: 480px) {
    font-size: 7rem;
  }
  
  @media (min-width: 768px) {
    font-size: 12rem;
    line-height: 0.8;
  }
  
  @media (min-width: 1024px) {
    font-size: 17rem;
  }
  
  @media (min-width: 1408px) {
    font-size: 23rem;
    line-height: 0.76;
  }
`

export const HomeContentSection = styled(motion.div)`
  margin-bottom: 80px;
  
  @media (min-width: 768px) {
    margin-bottom: 120px;
  }
  
  @media (min-width: 1024px) {
    margin-bottom: 200px;
  }
`

export const Content = styled.h2`
  width: 100%;
  font-size: 1.5rem;
  font-weight: 400;
  margin-left: 0;
  padding: 0 16px;
  color: ${(props) => props.theme.text};
  
  @media (min-width: 768px) {
    width: 70%;
    font-size: 1.8rem;
    margin-left: 48px;
    padding: 0;
  }
  
  @media (min-width: 1024px) {
    width: 53%;
    font-size: 2.3rem;
    margin-left: 124px;
  }
`

export const HomeFeatureSection = styled(motion.div)`
  margin-bottom: 80px;
  position: relative;
  
  @media (min-width: 768px) {
    margin-bottom: 120px;
  }
  
  @media (min-width: 1024px) {
    margin-bottom: 200px;
  }
  
  a {
    margin-bottom: 80px;
    position: relative;
    display: block;
    
    @media (min-width: 1024px) {
      margin-bottom: 200px;
    }
  }
`

export const FeaturedContent = styled(motion.div)`
  height: 280px;
  width: 100%;
  padding: 24px 16px;
  box-sizing: border-box;
  color: ${(props) => props.theme.text};
  
  @media (min-width: 768px) {
    height: 360px;
    padding: 40px 48px;
  }
  
  @media (min-width: 1024px) {
    height: 480px;
    padding: 56px 124px;
  }
  
  h3 {
    font-size: 1rem;
    
    @media (min-width: 768px) {
      font-size: 1.4rem;
    }
  }
  
  .meta {
    display: flex;
    h4 {
      font-size: 0.8rem;
      
      @media (min-width: 768px) {
        font-size: 1rem;
      }
      
      &:last-child {
        margin-left: 1rem;
      }
    }
  }
  
  .featured-title {
    position: absolute;
    bottom: -48px;
    font-size: 2.5rem;
    font-weight: 900;
    line-height: 1;
    margin: 0;
    text-transform: uppercase;
    
    @media (min-width: 480px) {
      font-size: 3.5rem;
    }
    
    @media (min-width: 768px) {
      bottom: -80px;
      font-size: 5rem;
      line-height: 1.1;
    }
    
    @media (min-width: 1024px) {
      bottom: -128px;
      font-size: 7rem;
      line-height: 90px;
    }
    
    .arrow {
      height: 40px;
      width: 60px;
      display: block;
      position: relative;
      overflow: hidden;
      
      @media (min-width: 768px) {
        height: 60px;
        width: 90px;
      }
      
      @media (min-width: 1024px) {
        height: 80px;
        width: 120px;
      }
      
      svg {
        position: absolute;
        top: 8px;
        left: -24px;
        width: 54px;
        
        @media (min-width: 768px) {
          top: 12px;
          left: -36px;
          width: 80px;
        }
        
        @media (min-width: 1024px) {
          top: 16px;
          left: -48px;
          width: 108px;
        }
        
        path {
          fill: ${(props) => props.theme.text};
        }
      }
    }
  }
`

export const FeaturedVideo = styled.div`
  position: absolute;
  z-index: -1;
  width: 100%;
  height: 280px;
  top: 0;
  display: block;
  overflow: hidden;
  
  @media (min-width: 768px) {
    height: 360px;
  }
  
  @media (min-width: 1024px) {
    height: 480px;
  }
`

export const FeaturedProjects = styled.div`
  margin-top: 80px;
  
  @media (min-width: 1024px) {
    margin-top: 200px;
  }
  
  button {
    background: ${(props) => props.theme.red};
    color: #fff;
    position: relative;
    padding: 16px;
    display: block;
    text-align: left;
    font-size: 1rem;
    line-height: 1;
    font-weight: 600;
    border: none;
    outline: none;
    cursor: pointer;
    
    @media (min-width: 768px) {
      padding: 20px;
      font-size: 1.4rem;
    }
    
    span {
      margin-right: 60px;
      display: block;
      
      @media (min-width: 768px) {
        margin-right: 100px;
      }
    }
    
    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      right: 15%;
      width: 24px;
      height: 5px;
      display: block;
      background: #fff;
      transform: translateY(-50%);
      
      @media (min-width: 768px) {
        right: 20%;
        width: 35px;
        height: 7px;
      }
    }
    
    &::before {
      margin-top: -6px;
      
      @media (min-width: 768px) {
        margin-top: -8px;
      }
    }
    
    &::after {
      margin-top: 6px;
      
      @media (min-width: 768px) {
        margin-top: 8px;
      }
    }
  }
`

export const HomeAboutSection = styled(motion.div)``

export const About = styled.div`
  width: 100%;
  
  h2 {
    font-size: 1.4rem;
    width: 100%;
    font-weight: 400;
    margin-left: 0;
    padding: 0 16px;
    color: ${(props) => props.theme.text};
    
    @media (min-width: 768px) {
      font-size: 1.8rem;
      width: 80%;
      margin-left: 48px;
      padding: 0;
    }
    
    @media (min-width: 1024px) {
      font-size: 2.3rem;
      width: 60%;
      margin-left: 124px;
    }
  }
  
  p {
    max-width: 100%;
    font-size: 0.9rem;
    line-height: 1.5rem;
    margin-left: 0;
    padding: 0 16px;
    margin-top: 24px;
    color: ${(props) => props.theme.text};
    
    @media (min-width: 768px) {
      max-width: 440px;
      font-size: 1rem;
      line-height: 1.6rem;
      margin-left: 48px;
      padding: 0;
    }
    
    @media (min-width: 1024px) {
      margin-left: 124px;
    }
  }
`

export const Sevices = styled.div`
  color: ${(props) => props.theme.text};
  width: 100%;
  margin-top: 48px;
  padding: 0 16px;
  
  @media (min-width: 768px) {
    width: auto;
    margin-top: 0;
    padding: 0;
  }
  
  h3 {
    font-size: 1.2rem;
    margin-bottom: 16px;
    
    @media (min-width: 768px) {
      font-size: 1.5rem;
    }
  }
`

export const AccordionHeader = styled(motion.div)`
  width: 100%;
  color: ${(props) => props.theme.red};
  height: 28px;
  display: flex;
  align-items: center;
  font-weight: 600;
  font-size: 0.95rem;
  margin: 6px 0;
  cursor: pointer;
  
  @media (min-width: 768px) {
    height: 32px;
    font-size: 1.15rem;
    margin: 8px 0;
  }
`

export const AccorionIcon = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  margin-right: 8px;
  
  span {
    width: 12px;
    height: 3px;
    background: ${(props) => props.theme.red};
    transition: 0.1s ease-in-out;
    
    @media (min-width: 768px) {
      width: 16px;
      height: 4px;
    }
  }
`

export const AccordionContent = styled(motion.div)`
  overflow: hidden;
  padding-left: 24px;
  
  @media (min-width: 768px) {
    padding-left: 40px;
  }
  
  span {
    width: 100%;
    margin: 6px 0;
    font-size: 0.8rem;
    color: ${(props) => props.theme.red};
    display: block;
    font-weight: 300;
    
    @media (min-width: 768px) {
      margin: 8px 0;
      font-size: 0.875rem;
    }
  }
`
