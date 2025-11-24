import { Outlet, useParams, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { AiOutlineUser } from "react-icons/ai";
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import star from "../assets/icons/star.png";
import wonder from "../assets/icons/tg-wonder.png";
import { useEffect } from "react";
import { getUser } from "../slices/userSlice";
import { useSelector } from "react-redux";
import { useAppDispatch, RootState } from "../store";
function Layout() {
    const user = useSelector((state: RootState) => state.user.userdata);
    const dispatch = useAppDispatch();
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    console.log("sss", token);
    if (token != null) localStorage.setItem("token", token);
    useEffect(() => {
        dispatch(getUser());
    }, []);
    return (
        <>
            {/* {user.id != null ? <Outlet /> : null} */}
            <Outlet />
            <Navbar />
            <Flex
                position="fixed"
                justifyContent="space-between"
                top="10px"
                width="100%"
                paddingX="20px"
            >
                <Box position="relative">
                    <Box
                        backgroundColor="#A9ACA9"
                        borderRadius="100px"
                        padding="5px"
                    >
                        <AiOutlineUser size={"24px"} />
                    </Box>
                    <Flex
                        width="16px"
                        height="16px"
                        backgroundColor="#18BCFE"
                        borderRadius="100%"
                        position="absolute"
                        bottom="-5px"
                        left="0px"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Text fontSize="12px">{user.level}</Text>
                    </Flex>
                </Box>
                <Flex justifyContent="center" gap="30px">
                    <Flex
                        backgroundColor="#A9ACA9"
                        borderRadius="100px"
                        paddingY="2px"
                        paddingX="5px"
                        alignItems="center"
                    >
                        <Image
                            src={star}
                            alt="alt"
                            width="24px"
                            height="24px"
                        />
                        <Text color="white">{user.coins}</Text>
                    </Flex>
                    <Flex
                        backgroundColor="#A9ACA9"
                        borderRadius="100px"
                        paddingY="2px"
                        paddingX="5px"
                        alignItems="center"
                    >
                        <Image
                            src={wonder}
                            alt="alt"
                            width="24px"
                            height="24px"
                        />
                        <Text color="white">{user.wonder}</Text>
                    </Flex>
                </Flex>
            </Flex>
        </>
    );
}

export default Layout;
