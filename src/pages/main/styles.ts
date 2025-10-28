import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 100px;
  overflow: hidden;
`;
export const CardsContainer = styled.div`
  margin: 0px auto;
  width: 970px;
  justify-content: center;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  align-items: center;
`;
export const Heading = styled.h1`
  font-size: 50px;
  letter-spacing: -2px;
  line-height: 130%;
  font-weight: 500;
  color: ${colors.primary01};
`;
export const OptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 1100px;
  max-width: 1100px;
  margin: 0px auto;
  gap: 64px;
  align-items: center;
`;
