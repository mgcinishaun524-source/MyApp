import React from 'react'
import styled from 'styled-components'

const Wrapper = styled.div`
  background: #0052a3;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
`

const Container = styled.div`

`

const Title = styled.h1`
  font-size: 48px;
  margin-bottom: 10px;
`

const Subtitle = styled.p`
  font-size: 18px;
  margin-bottom: 30px;
`

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px; 
`


const PrimaryButton = styled.button`
  background: white;
  color: #0052a3;
  padding: 12px 25px;
  border-radius: 5px;
  border: none;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
`


const Button = styled.button`
  background: transparent;
  color: white;
  padding: 12px 25px;
  border-radius: 5px;
  border: 2px solid white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
`

const Hero = () => {
  return (
    <Wrapper>
      <Container>
        <Title>Welcome to MyApp</Title>
        <Subtitle>Create something amazing and inspire the world with your ideas</Subtitle>
        
        <ButtonGroup>
          <PrimaryButton>Get Started</PrimaryButton>
          < Button>Learn More</Button>
        </ButtonGroup>
      </Container>
    </Wrapper>
  )
}

export default Hero