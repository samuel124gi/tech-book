import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;
  text-align: center;
`;
// export const TextContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 32px;
// `;

export const Heading = styled.h1`
  font-size: 34px;
  letter-spacing: -1px;
  line-height: 130%;
  color: ${colors.primary01};
`;

export const Name = styled.p`
  font-size: 20px;
  letter-spacing: -2%;
  line-height: 140%;
  color: ${colors.primary03};
`;
