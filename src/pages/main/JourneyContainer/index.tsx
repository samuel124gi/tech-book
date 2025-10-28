import {
  BackgroundImageContainer,
  BottomContainer,
  Container,
  Heading,
  InnerContainer,
  MainContainer,
  TopContainer,
  Text,
  TextContainer,
  NumberContainer,
} from "./styles";
import Background from "../../../assets/icons/pattern-light-bg.svg";
import Arrow from "../../../assets/icons/pattern-arrow.svg";
const Journey = () => {
  return (
    <MainContainer>
      <BackgroundImageContainer>
        <Background />
      </BackgroundImageContainer>
      <InnerContainer>
        <TextContainer>
          <Heading>
            Your tech <br /> reading journey
          </Heading>
          <BottomContainer>
            <Container>
              <TopContainer>
                <NumberContainer>1</NumberContainer>
                <Arrow></Arrow>
              </TopContainer>
              <Text>
                Choose your <br /> membership tier
              </Text>
            </Container>
            <Container>
              <TopContainer>
                <NumberContainer>2</NumberContainer>
                <Arrow></Arrow>
              </TopContainer>
              <Text>
                Get your monthly <br /> book selection
              </Text>
            </Container>
            <Container>
              <TopContainer>
                <NumberContainer>3</NumberContainer>
                <Arrow></Arrow>
              </TopContainer>
              <Text>
                Join our discussion <br /> forums
              </Text>
            </Container>
            <Container>
              <TopContainer>
                <NumberContainer>4</NumberContainer>
              </TopContainer>
              <Text>
                Attend exclusive <br /> meetups
              </Text>
            </Container>
          </BottomContainer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Journey;
