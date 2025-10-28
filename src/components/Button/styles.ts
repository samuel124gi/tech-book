import styled from "@emotion/styled";
import { ButtonVariant } from "../../types/component";
import colors from "../../styles/colors";

export const StyledButton = styled.button<{
  variant: ButtonVariant;
}>`
  cursor: pointer;
  font-size: 16px;
  ${({ variant }) =>
    variant === "primary" &&
    `
   background-color: ${colors.secondary04};
  width: 380px;
  height: 64px;
  border-radius: 8px;
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  border: 2px solid ${colors.primary01};

  &:hover {
    background-color: "#013C3B";
  }
    
  `}

  ${({ variant }) =>
    variant === "secondary" &&
    `
    color: ${colors.white};
   background-color:transparent;
  width: 380px;
  height: 64px;
  border-radius: 8px;
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  border: 2px solid ${colors.white};

  &:hover {
    background-color: "#013C3B";
  }
  `}${({ variant }) =>
    variant === "tertiary" &&
    `
   background-color: ${colors.secondary04};
  width: 100%;
  height: 63px;
  border-radius: 8px;
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  border: 1.5px solid ${colors.primary01};
  &:hover {
    background-color: "#013C3B";
  }
    
  `}
`;
