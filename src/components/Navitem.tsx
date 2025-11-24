interface props {
    title: string;
    url: string;
    index: number;
    selected: boolean;
    onClick: Function;
}

function Navitem({ title, url, index, onClick, selected }: props) {
    return (
        <div
            className={`flex flex-col items-center m-1 rounded-xl w-[100%] ${
                selected ? "bg-[#A9ACA9]" : "null"
            }`}
            onClick={() => {
                console.log(`${title} button is pressed`);
                onClick(index);
            }}
        >
            <img src={`/images/tg-${url}.png`} width={40} />
            <div style={{ fontFamily: "Pixelify Sans" }}>{title}</div>
        </div>
    );
}

export default Navitem;
