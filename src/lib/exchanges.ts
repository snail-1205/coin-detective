type ExchangeInfo = {
    name: string;
    logo: string;
    defaultRateMaker: number;
    rateMaker: number;
    defaultRateTaker: number;
    rateTaker: number;
    paybackRate: string;
    paybackInfos: string[];
    totalPaybackInfo: string;
    linkUrl: string;
};

export function findExchange(name: string) {
    return exchanges.find((exchange) => exchange.name == name) ?? exchanges[0];
}

export const exchanges: ExchangeInfo[] = [
    {
        name: "Bybit",
        logo: "/bybit-logo.svg",
        defaultRateMaker: 0.02,
        rateMaker: 0.012,
        defaultRateTaker: 0.055,
        rateTaker: 0.033,
        paybackRate: "40%",
        paybackInfos: ["20% Cashback Every Monday", "20% Cashback on the 1st of Every Month"],
        totalPaybackInfo: "Up to 40% Cashback!",
        linkUrl: "https://www.bybit.com",
    },
    {
        name: "OKX",
        logo: "/okx-logo.svg",
        defaultRateMaker: 0.02,
        rateMaker: 0.012,
        defaultRateTaker: 0.05,
        rateTaker: 0.03,
        paybackRate: "40%",
        paybackInfos: ["20% Cashback Every Day", "20% Cashback on the 1st of Every Month"],
        totalPaybackInfo: "Up to 40% Cashback!",
        linkUrl: "https://www.okx.com",
    },
    {
        name: "BingX",
        logo: "/bing-x-logo.svg",
        defaultRateMaker: 0.02,
        rateMaker: 0.011,
        defaultRateTaker: 0.05,
        rateTaker: 0.0275,
        paybackRate: "55%",
        paybackInfos: ["45% Cashback Every Day"],
        totalPaybackInfo: "Up to 40% Cashback!",
        linkUrl: "https://bingx.com",
    },
    {
        name: "Bitget",
        logo: "/bitget-logo.svg",
        defaultRateMaker: 0.02,
        rateMaker: 0.012,
        defaultRateTaker: 0.05,
        rateTaker: 0.03,
        paybackRate: "40%",
        paybackInfos: ["20% Cashback Every Day", "20% Cashback on the 1st of Every Month"],
        totalPaybackInfo: "Up to 40% Cashback!",
        linkUrl: "https://www.bitget.com",
    },
];
