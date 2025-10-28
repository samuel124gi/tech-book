import {
  BackgroundImageContainer,
  BottomContainer,
  Container,
  Heading,
  ImagesContainer,
  InnerContainer,
  MainContainer,
  RatingContainer,
  RatingText,
  TextContainer,
  Line,
  Date,
  FooterContainer,
} from "./styles";
import Background from "../../../assets/icons/pattern-dark-bg.svg";
import Button from "../../../components/Button";
import Arrow from "../../../assets/icons/icon-arrow-up.svg";
import Star from "../../../assets/icons/stars.svg";
import Character from "../../../assets/icons/characters.svg";
import LinkedIn from "../../../assets/icons/logo-linkedin.svg";
import BlueSky from "../../../assets/icons/logo-bluesky.svg";
const Footer = () => {
  return (
    <MainContainer>
      <BackgroundImageContainer>
        <Background />
      </BackgroundImageContainer>
      <InnerContainer>
        <TextContainer>
          <Heading>
            Ready to debug your <br /> reading list?
          </Heading>
          <Button variant="secondary">
            REVIEW MEMBERSHIP OPTIONS
            <Arrow />
          </Button>
          <Container>
            <Character />
            <RatingContainer>
              <Star />
              <RatingText>200+ developers joined already</RatingText>
            </RatingContainer>
          </Container>
          <BottomContainer>
            <Line />
            <FooterContainer>
              <Date>© 2024 – Tech Book Club</Date>
              <ImagesContainer>
                <BlueSky />
                <LinkedIn />
              </ImagesContainer>
            </FooterContainer>
          </BottomContainer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Footer;
