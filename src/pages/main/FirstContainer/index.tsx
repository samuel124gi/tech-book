import {
  Container,
  DescriptionContainer,
  Heading,
  ImageContainer,
  InnerContainer,
  MainContainer,
  TextContainer,
  Text,
} from "./styles";

import Image from "../../../assets/icons/reading-character.svg";
import Mark from "../../../assets/icons/icon-check.svg";

const FirstContainer = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <ImageContainer>
          <Image />
        </ImageContainer>
        <TextContainer>
          <Heading>Read together, grow together</Heading>
          <DescriptionContainer>
            <Container>
              <Mark />
              <Text>
                Monthly curated tech reads selected by industry experts
              </Text>
            </Container>
            <Container>
              <Mark />
              <Text>
                Virtual and in-person meetups for deep-dive discussions
              </Text>
            </Container>
            <Container>
              <Mark />
              <Text>Early access to new tech book releases</Text>
            </Container>
            <Container>
              <Mark />
              <Text>Author Q&A sessions with tech thought leaders</Text>
            </Container>
          </DescriptionContainer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default FirstContainer;
