import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  width: 1100px;
  border-radius: 12px;
  height: 400px;
  margin: 0px auto;
  max-width: 1100px;
`;
export const InnerContainer = styled.div`
  z-index: 11;
  height: 100%;
  display: flex;
  gap: 64px;
  flex-direction: column;
  justify-content: center;
  position: relative;
`;
export const NumberContainer = styled.div`
  height: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 40px;
  border-radius: 4px;
  border: 2px solid ${colors.primary01};
  text-align: center;
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 64px;
  flex-direction: column;
  justify-content: center;
`;

export const BottomContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 70px;
`;
export const Container = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;
`;
export const TopContainer = styled.div`
  display: flex;
  gap: 4px;
  width: 100%;
  justify-content: space-between;
  align-items: center;
`;

export const BackgroundImageContainer = styled.div`
  position: absolute;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(30deg, #faf5f3, #e9f0f3);
`;

export const Heading = styled.h1`
  font-size: 50px;
  line-height: 120%;
  letter-spacing: -2px;
  font-weight: bold;

  text-align: center;
  color: ${colors.primary01};
`;
export const Text = styled.p`
  color:${colors.primary03}
  font-size: 18px;
  line-height: 130%;
  letter-spacing: -1px;
  font-weight: 400;
`;
