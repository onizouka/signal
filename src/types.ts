export interface Message{
    text: string;
    sent: boolean;
    time: number;
}
export interface FeatureItem{
    icon: string;
    title: string;
    description: string;
}
export interface StatementProps{
    tag: string;
    title: string;
    body: string;
    emoji: string;
    reverse?: boolean;
    bg?: string;
}
export interface FooterProps{
    title: string;
    link: string[];
}

