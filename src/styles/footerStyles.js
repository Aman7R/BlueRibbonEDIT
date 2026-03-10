import { styled, css } from 'styled-components'

export const FooterNav = styled.div`
  height: auto;
  min-height: 200px;
  margin-top: 120px;
  padding-bottom: 48px;
  
  @media (min-width: 768px) {
    margin-top: 200px;
    min-height: 250px;
  }
  
  @media (min-width: 1024px) {
    margin-top: 296px;
    height: 300px;
  }
`

export const FooterContent = styled.div`
  color: ${(props) => props.theme.red};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  flex: 1;
  margin-bottom: 16px;
  
  @media (min-width: 768px) {
    font-size: 1.4rem;
    line-height: 1.2;
    margin-bottom: 0;
  }
  
  @media (min-width: 1024px) {
    font-size: 1.8rem;
    line-height: 0.5rem;
  }
  
  ${(props) =>
    props.wider &&
    css`
      flex: 2;
    `}
`

export const FooterSocial = styled.div`
  display: flex;
  position: relative;
  
  a {
    position: relative;
    display: block;
    width: 20px;
    height: 20px;
    padding: 6px;
    
    @media (min-width: 768px) {
      width: 24px;
      height: 24px;
      padding: 8px;
    }
    
    svg {
      width: 100%;
      height: 100%;
    }
  }
`
