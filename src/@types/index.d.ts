interface JwtPayload {
    email: string;
    isAdmin: boolean;
    userId: any;
}

interface UserExchange {
    id: number;
    exchangeName: string;
    uid: string;
    email: string;
    nickname: string;
    status: string;
    createdAt: string;
}

interface UserPayback {
    id: number;
    uid: string;
    exchangeName: string;
    paybackAt: Date;
    amount: string;
}

interface NoticeData {
    id: number;
    title: string;
    tag: string;
    content: string;
    createdAt: string;
}

interface BotHelp {
    id: number;
    title: string;
    content: string;
    updatedAt: string;
}

type BotHelpItem = BotHelp & {
    isSaving?: boolean;
    message?: string;
    messageType?: "success" | "error";
};

interface ChatMessageLogItem {
    id: number;
    channelId: string;
    room: number;
    nickname: string | null;
    eventType: "deleted" | "modified";
    previousContent: string | null;
    newContent: string | null;
    occurredAt: string;
}
