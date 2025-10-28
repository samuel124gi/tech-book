import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;
export const InnerContainer = styled.div`
  z-index: 11;
  height: 100%;
  display: flex;
  padding: 20px 0px;
  margin: 0px auto;
  gap: 20px;
  flex-direction: column;
  justify-content: center;
  width: 1100px;
  max-width: 1100px;
  position: relative;
`;
export const BOttomContainer = styled.div`
  z-index: 11;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: auto;
  width: 1100px;
  max-width: 1100px;
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 32px;
  flex-direction: column;
  justify-content: center;
`;
export const TopTextContainer = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;
  justify-content: center;
`;
export const BottomTextContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-direction: column;
  justify-content: center;
`;
export const Container = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;
export const RatingContainer = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;
export const RatingText = styled.p`
  color:${colors.primary03}
  font-size: 14px;
  line-height: 120%;
  letter-spacing: -1px;
  font-weight: 200;
  opacity: 0.75;
`;
export const BackgroundImageContainer = styled.div`
  position: absolute;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(to right bottom, #faf5f3, #e9f0f3);
`;
export const ImageContainer = styled.div`
  width: 100%;
`;

export const Heading = styled.h1`
  background: linear-gradient(107deg, #ff9a60 -11.37%, #062630 61.84%);
  font-size: 52px;
  line-height: 120%;
  letter-spacing: -2px;
  font-weight: bold;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;
export const Title = styled.p`
  color:${colors.primary03}
  font-size: 20px;
  line-height: 140%;
  letter-spacing: -0.5px;
  font-weight: 400;
  font-family: Inter;
`;
