import FirstContainer from "./FirstContainer";
import Footer from "./Footer";
import Hero from "./Hero";
import Journey from "./JourneyContainer";
import Options from "./OptionsContainer";
import RatingContainer from "./RatingContainer";
import SecondContainer from "./SecondContainer";
import {
  CardsContainer,
  Heading,
  MainContainer,
  OptionContainer,
} from "./styles";

const options = [
  {
    name: "Starter",
    price: "$19",
    firstBenefit: "1 book/month",
    duration: "/month",
    secondBenefit: "Online forums",
    buttonText: "SUSCRIBE NOW",
    isPro: false,
  },
  {
    name: "Pro",
    price: "$29",
    duration: "/month",
    firstBenefit: "2 books/month",
    secondBenefit: "Virtual meetups",
    buttonText: "SUSCRIBE NOW",
    isPro: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    firstBenefit: "Team acesss",
    secondBenefit: "Private sessions",
    buttonText: "TALK TO US",
    isPro: false,
  },
];

const Main = () => {
  return (
    <MainContainer>
      <Hero />
      <FirstContainer />
      <SecondContainer />
      <Journey />
      <OptionContainer>
        <Heading>Membership options</Heading>
        <CardsContainer>
          {options.map((option) => (
            <Options
              name={option.name}
              price={option.price}
              firstBenefit={option.firstBenefit}
              secondBenefit={option.secondBenefit}
              isPro={option.isPro}
              duration={option.duration}
              buttonText={option.buttonText}
            />
          ))}
        </CardsContainer>
      </OptionContainer>
      <RatingContainer />
      <Footer />
    </MainContainer>
  );
};

export default Main;
