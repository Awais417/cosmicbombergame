import {
    useNumberInput,
    Button,
    Flex,
    HStack,
    Input,
    Image,
    Select,
    Text,
    VStack,
} from "@chakra-ui/react";
import { ArrowForwardIcon, TimeIcon } from "@chakra-ui/icons";
import star from "../assets/icons/star.png";
import arrowdown from "../assets/icons/arrowdown.png";

interface inputData {
    step: number;
    defaultValue: number;
    min: number;
    max: number;
}
function InputPoint({ step, defaultValue, min, max }: inputData) {
    const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
        useNumberInput({
            step: step,
            defaultValue: defaultValue,
            min: min,
            max: max,
        });

    const inc = getIncrementButtonProps();
    const dec = getDecrementButtonProps();
    const input = getInputProps();

    return (
        <HStack maxW="320px">
            <Button {...dec}>-</Button>
            <Input {...input} width="70px" />

            <Button {...inc}>+</Button>
        </HStack>
    );
}

function EarnPage() {
    return (
        <VStack className="w-full h-[100vh]">
            <VStack className="w-full mt-12 mb-4">
                <Text fontFamily="Pixelify Sans" fontSize="18px">
                    Earn Currency by Converting Coins
                </Text>
                <Flex
                    justifyContent="space-between"
                    padding={5}
                    borderWidth={2}
                    borderColor="#444444"
                    borderRadius={12}
                    width="90%"
                >
                    <InputPoint step={1} defaultValue={125} min={0} max={183} />
                    <span className="relative">
                        <Button
                            leftIcon={<Image src={star} width={"16px"} />}
                            bgColor="#E2E8F0"
                            borderColor="#E2E8F0"
                        >
                            Coins
                        </Button>
                        <Text
                            position="absolute"
                            bottom="-20px"
                            fontSize="12px"
                            width="100%"
                            align="center"
                            color="#666666"
                        >
                            183 available
                        </Text>
                    </span>
                </Flex>
                <Image src={arrowdown} width={"32px"} />
                <Flex
                    justifyContent="space-between"
                    padding={5}
                    borderWidth={2}
                    borderColor="#444444"
                    borderRadius={12}
                    width="90%"
                >
                    <InputPoint step={1} defaultValue={91} min={0} max={183} />
                    <span className="relative">
                        <Select placeholder="Wonder" width="105px"></Select>
                        <Text
                            position="absolute"
                            bottom="-20px"
                            fontSize="12px"
                            width="100%"
                            align="center"
                            color="#666666"
                        >
                            54215 remaining
                        </Text>
                    </span>
                </Flex>
            </VStack>
            <VStack className="w-full my-8">
                <Flex
                    justifyContent="space-between"
                    padding={5}
                    borderWidth={2}
                    borderColor="#444444"
                    borderRadius={12}
                    width="90%"
                >
                    <HStack>
                        <ArrowForwardIcon />
                        <Text>To</Text>
                    </HStack>
                    <Select
                        placeholder="crypto@bro.com"
                        width="50%"
                        variant="unstyled"
                    />
                </Flex>
                <Flex
                    justifyContent="space-between"
                    padding={5}
                    borderWidth={2}
                    borderColor="#444444"
                    borderRadius={12}
                    width="90%"
                >
                    <HStack>
                        <TimeIcon />
                        <Text>Transer time</Text>
                    </HStack>
                    <Text>-3 minutes</Text>
                </Flex>
                <Button
                    borderWidth={2}
                    borderColor="#444444"
                    borderRadius={12}
                    backgroundColor="#4DABF7"
                    width="90%"
                >
                    Send it
                </Button>
            </VStack>
        </VStack>
    );
}

export default EarnPage;
