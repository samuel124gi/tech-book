import {
  BackgroundImageContainer,
  BOttomContainer,
  BottomTextContainer,
  Container,
  Heading,
  ImageContainer,
  InnerContainer,
  MainContainer,
  RatingContainer,
  RatingText,
  TextContainer,
  Title,
  TopTextContainer,
} from "./styles";
import Background from "../../../assets/icons/pattern-light-bg.svg";
import Image from "../../../assets/icons/hero.svg";
import Logo from "../../../assets/icons/logo.svg";
import Button from "../../../components/Button";
import DownArrow from "../../../assets/icons/icon-arrow-down.svg";
import Star from "../../../assets/icons/stars.svg";
import Character from "../../../assets/icons/characters.svg";
const Hero = () => {
  return (
    <MainContainer>
      <BackgroundImageContainer>
        <Background />
      </BackgroundImageContainer>
      <InnerContainer>
        <Logo />
        <BOttomContainer>
          <TextContainer>
            <TopTextContainer>
              <Heading>Join the ultimate tech book club</Heading>
              <Title>
                Turn your reading time into learning time with fellow tech{" "}
                <br />
                enthusiasts. Get curated recommendations, join vibrant <br />
                discussions, and level up your skills one chapter at a time.
              </Title>
            </TopTextContainer>
            <BottomTextContainer>
              <Button variant="primary">
                REVIEW MEMBERSHIP OPTIONS
                <DownArrow />
              </Button>
              <Container>
                <Character />
                <RatingContainer>
                  <Star />
                  <RatingText>200+ developers joined already</RatingText>
                </RatingContainer>
              </Container>
            </BottomTextContainer>
          </TextContainer>
          <ImageContainer>
            <Image />
          </ImageContainer>
        </BOttomContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Hero;
