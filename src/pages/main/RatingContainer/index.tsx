import { Heading, MainContainer, Name } from "./styles";
import Star from "../../../assets/icons/stars.svg";
const RatingContainer = () => {
  return (
    <MainContainer>
      <Star />
      <Heading>
        "This book club transformed my technical <br /> reading from a solitary
        activity into an <br /> enriching community experience. The <br />{" "}
        discussions are gold!"
      </Heading>
      <Name>Sarah Chen, Software Architect</Name>
    </MainContainer>
  );
};

export default RatingContainer;
