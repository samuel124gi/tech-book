import {
  Heading,
  ImageContainer,
  InnerContainer,
  MainContainer,
  TextContainer,
  Text,
  ClubsContainer,
  ImagesContainer,
} from "./styles";

import Image from "../../../assets/icons/icon-club.svg";
import Clubs from "../../../assets/icons/clubs.svg";
const SecondContainer = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <TextContainer>
          <Heading>Not your average book club</Heading>
          <Text>
            Connect with a community that speaks your language - <br /> from
            Python to TypeScript and everything in between. Our <br />
            discussions blend technical depth with practical <br />
            applications.
          </Text>
        </TextContainer>
        <ImagesContainer>
          <ImageContainer>
            <Image />
          </ImageContainer>
          <ClubsContainer>
            <Clubs />
          </ClubsContainer>
        </ImagesContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default SecondContainer;
