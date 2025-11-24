import { Box, Button, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import {
    AiOutlineCheckSquare,
    AiOutlineCloseSquare,
    AiOutlineBorder,
} from "react-icons/ai";
import { getOffers } from "../slices/offersSlice";
import { offerClaim } from "../slices/offersSlice";
import { useSelector } from "react-redux";
import { useAppDispatch, RootState } from "../store";
import { Link } from "react-router-dom";

const mockData = {
    offers: [
        {
            key: "cb.play",
            progress: 100,
            claimed: false,
            end_date: "12/31/2024 0:00:00",
            reward_type: "coins",
            reward_amount: 25,
            cta: "https://cosmicbomber.xyz/",
            title: "Play Cosmic Bomber Game",
            desc: "Play Cosmic Bomber with the same email address as your account or add the email address in Profile Settings",
        },
        {
            key: "cb.win.1",
            progress: 0,
            claimed: false,
            end_date: null,
            reward_type: "coins",
            reward_amount: 100,
            cta: "https://cosmicbomber.xyz/",
            title: "Win a match in Cosmic Bomber Game",
            desc: "Play and win a Cosmic Bomber game, use the same email address as your account or add the email address in Profile Settings",
        },
        {
            key: "wl.dl",
            progress: 0,
            claimed: false,
            end_date: "12/31/2023 0:00:00",
            reward_type: "coins",
            reward_amount: 25,
            cta: "https://wreckleague.xyz",
            title: "Download and Play WreckLeague",
            desc: "Make sure to sign up or login into nWayPlay using the same email or add the email in profile settings",
        },
        {
            key: "cb.follow.x",
            progress: 0,
            claimed: true,
            end_date: null,
            reward_type: "coins",
            reward_amount: 10,
            cta: "https://x.com/Cosmic_Bomber/",
            title: "Follow us on X",
            desc: "Follow us on X!",
        },
        {
            key: "cb.like.x",
            progress: 0,
            claimed: false,
            end_date: null,
            reward_type: "coins",
            reward_amount: 50,
            cta: "https://x.com/Cosmic_Bomber/status/1833936981518417977",
            title: "Like this Tweet on X",
            desc: "Like this Tweet!",
        },
        {
            key: "cb.like.3",
            progress: 0,
            claimed: false,
            end_date: null,
            reward_type: "coins",
            reward_amount: 50,
            cta: "https://x.com/Cosmic_Bomber/status/1833936981518417977",
            title: "Like this Tweet on X",
            desc: "Like this Tweet!",
        },
        {
            key: "cb.like.1",
            progress: 0,
            claimed: false,
            end_date: null,
            reward_type: "coins",
            reward_amount: 50,
            cta: "https://x.com/Cosmic_Bomber/status/1833936981518417977",
            title: "Like this Tweet on X",
            desc: "Like this Tweet!",
        },
        {
            key: "cb.like.2",
            progress: 0,
            claimed: false,
            end_date: null,
            reward_type: "coins",
            reward_amount: 50,
            cta: "https://x.com/Cosmic_Bomber/status/1833936981518417977",
            title: "Like this Tweet on X",
            desc: "Like this Tweet!",
        },
        {
            key: "cb.like.4",
            progress: 0,
            claimed: false,
            end_date: null,
            reward_type: "coins",
            reward_amount: 50,
            cta: "https://x.com/Cosmic_Bomber/status/1833936981518417977",
            title: "Like this Tweet on X",
            desc: "Like this Tweet!",
        },
    ],
};
interface OfferData {
    keyname: string;
    progress: number;
    claimed: boolean;
    end_date: string | null;
    reward_type: string;
    reward_amount: number;
    cta: string;
    title: string;
    desc: string;
    expired: boolean;
    index: number;
}

function OfferComponent({
    keyname,
    progress,
    claimed,
    end_date,
    reward_type,
    reward_amount,
    cta,
    title,
    desc,
    expired,
    index,
}: OfferData) {
    const dispatch = useAppDispatch();
    const claim = () => {
        dispatch(offerClaim({ keyname: keyname, index: index }));
    };
    return (
        <Flex
            justifyContent="space-between"
            padding={5}
            borderWidth={2}
            borderColor="#444444"
            borderRadius={12}
            width="90%"
        >
            <HStack>
                {expired ? (
                    <AiOutlineCloseSquare size={24} color="#999999" />
                ) : claimed ? (
                    <AiOutlineCheckSquare size={24} color="#999999" />
                ) : progress == 100 ? (
                    <AiOutlineCheckSquare size={24} color="#B2F2BB" />
                ) : (
                    <AiOutlineBorder size={24} />
                )}

                <Flex direction="column">
                    <Text fontSize="sm">{title}</Text>
                    <Text>${reward_amount} Coins</Text>
                </Flex>
            </HStack>

            {expired ? (
                <Button
                    bgColor="#E2E8F0"
                    borderColor="#444444"
                    borderWidth={2}
                    width="80px"
                >
                    Expired
                </Button>
            ) : claimed ? (
                <Button
                    bgColor="#E2E8F0"
                    borderColor="#444444"
                    borderWidth="2px"
                    width="80px"
                >
                    Claimed
                </Button>
            ) : progress == 100 ? (
                <Button
                    bgColor="#B2F2BB"
                    borderColor="#444444"
                    borderWidth="2px"
                    width="80px"
                    onClick={() => {
                        claim();
                    }}
                >
                    claim
                </Button>
            ) : (
                <Button
                    bgColor="#A5D8FF"
                    borderColor="#444444"
                    borderWidth={2}
                    width="80px"
                >
                    <Link to={cta}>Launch</Link>
                </Button>
            )}
        </Flex>
    );
}

function OffersPage() {
    const offers = useSelector((state: RootState) => state.offers);
    const dispatch = useAppDispatch();
    const [data, setData] = useState(mockData);
    useEffect(() => {
        dispatch(getOffers());
    }, []);

    useEffect(() => {
        console.log("offers", offers);
    });
    let expired: boolean;
    return (
        <VStack className="w-full h-[100vh]">
            <VStack className="w-full mt-12 mb-4">
                <Text fontFamily="Pixelify Sans" fontSize="18px">
                    Earn more coins by earning offers
                </Text>
                {offers?.offers?.map((offer, index) => {
                    if (
                        offer.end_date != null &&
                        Date.parse(new Date().toString()) >
                            Date.parse(
                                offer.end_date != null
                                    ? offer.end_date
                                    : "12/31/2099 0:00:00"
                            )
                    ) {
                        expired = true;
                    } else expired = false;
                    return (
                        <OfferComponent
                            key={offer.key}
                            keyname={offer.key}
                            progress={offer.progress}
                            claimed={offer.claimed}
                            end_date={offer.end_date}
                            reward_type={offer.reward_type}
                            reward_amount={offer.reward_amount}
                            cta={offer.cta}
                            title={offer.title}
                            desc={offer.desc}
                            expired={expired}
                            index={index}
                        />
                    );
                })}
                <Box height=" 80px"></Box>
            </VStack>
        </VStack>
    );
}

export default OffersPage;
