import {
  Benefit,
  OptionPrice,
  OptionName,
  Group,
  Card,
  CardsContainer,
  FlexContainer,
  Duration,
  Line,
} from "./styles";
import Box from "../../../assets/icons/icon-check.svg";
import Button from "../../../components/Button";

interface cardProps {
  name: string;
  isPro: boolean;
  price: string;
  duration?: string;
  firstBenefit: string;
  secondBenefit: string;
  buttonText: string;
}

const OptionContainer = ({
  isPro,
  name,
  price,
  duration,
  firstBenefit,
  secondBenefit,
  buttonText,
}: cardProps) => {
  return (
    <CardsContainer>
      <Card isPro={isPro}>
        <Group>
          <OptionName>{name}</OptionName>
          <FlexContainer>
            <OptionPrice>{price}</OptionPrice>
            <Duration>{duration}</Duration>
          </FlexContainer>
        </Group>
        <Line />
        <Group>
          <FlexContainer>
            <Box />
            <Benefit>{firstBenefit}</Benefit>
          </FlexContainer>
          <FlexContainer>
            <Box />
            <Benefit>{secondBenefit}</Benefit>
          </FlexContainer>
        </Group>
        <Button variant="tertiary">{buttonText}</Button>
      </Card>
    </CardsContainer>
  );
};

export default OptionContainer;
