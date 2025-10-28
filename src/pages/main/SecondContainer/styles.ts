import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

export const InnerContainer = styled.div`
  z-index: 11;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: auto;
  gap: 80px;
  width: 1100px;
  max-width: 1100px;
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 34px;
  width: 530px;
  flex-direction: column;
  justify-content: center;
`;
export const ImagesContainer = styled.div`
  position: relative;
`;
export const ImageContainer = styled.div`
  position: relative;
`;
export const ClubsContainer = styled.div`
  position: absolute;
  left: -80px;
  bottom: 20px;
`;
export const Heading = styled.h1`
  font-size: 50px;
  line-height: 130%;
  letter-spacing: -2px;
  font-weight: bold;
  color: ${colors.primary01};
`;
export const Text = styled.p`
  color:${colors.primary03}
  font-size: 20px;
  line-height: 140%;
  letter-spacing: -0.5px;
  font-weight: 400;
  font-family: Inter;
`;
