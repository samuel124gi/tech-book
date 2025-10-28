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
  align-items: center;
  justify-content: center;
  width: 1100px;
  max-width: 1100px;
  position: relative;
`;
export const BottomContainer = styled.div`
  gap: 24px;
  display: flex;
  flex-direction: column;
  margin: auto;
  width: 1100px;
  max-width: 1100px;
`;
export const FooterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

export const TextContainer = styled.div`
  display: flex;
  gap: 32px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 100%;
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
  color: ${colors.white};
  font-size: 14px;
  line-height: 120%;
  letter-spacing: -1px;
  font-weight: 200;
`;
export const Date = styled.small`
  color: ${colors.white};
  font-size: 14px;
  line-height: 120%;
  letter-spacing: -1px;
  font-weight: 200;
`;
export const BackgroundImageContainer = styled.div`
  position: absolute;
  width: 100%;
  overflow: hidden;
  z-index: 11;
  background: ${colors.primary01};
`;
export const ImagesContainer = styled.div`
  display: flex;
  gap: 24px;
`;

export const Heading = styled.h1`
  color: ${colors.secondary01};
  font-size: 52px;
  line-height: 120%;
  letter-spacing: -2px;
  font-weight: bold;
`;
export const Line = styled.div`
  height: 2px;
  background: ${colors.primary03};
  width: 1100px;
`;
