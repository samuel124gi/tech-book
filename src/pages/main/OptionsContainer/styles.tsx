import styled from "@emotion/styled";
import colors from "../../../styles/colors";

interface cardProps {
  isPro?: boolean;
}

export const CardsContainer = styled.div`
  margin: 0px auto;
  width: 970px;
  justify-content: center;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

export const Card = styled.div<cardProps>`
  background-color: ${colors.white};
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 358px;
  border-radius: 8px;
  border: 2px solid ${colors.primary02};
  ${({ isPro }) =>
    isPro &&
    ` 
    height: 390px;
    background: linear-gradient(to right bottom, #faf5f3, #e9f0f3);
  `}
`;

export const OptionName = styled.p`
  font-size: 24px;
  font-weight: bold;
  line-height: 25px;
  letter-spacing: 0px;
`;
export const OptionPrice = styled.p`
  font-size: 34px;
  line-height: 130%;
  letter-spacing: -1px;
  font-weight: 400;
  color: ${colors.primary01};
`;
export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Benefit = styled.p`
  font-size: 15px;
  line-height: 140%;
  font-weight: 400;
  color: ${colors.primary03};
`;

export const Duration = styled.p`
  font-size: 15px;
  line-height: 140%;
  letter-spacing: -0.5px;
  font-weight: 400;
  color: ${colors.primary03};
`;
export const FlexContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Line = styled.div`
  height: 1px;
  width: 100%;
  background: ${colors.primary02};
`;
